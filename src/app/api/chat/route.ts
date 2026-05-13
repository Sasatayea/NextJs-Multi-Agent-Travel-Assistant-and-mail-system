import { NextResponse } from "next/server";
import { ChatOpenAI } from "@langchain/openai";
import { plannerAgent } from "@/lib/agents/plannerAgent";
import { reviewerAgent } from "@/lib/agents/reviewerAgent";
import { flightAgent } from "@/lib/agents/flightAgent";
import { hotelAgent } from "@/lib/agents/hotelAgent";

export async function POST(req: Request) {
  try {
    const { message } = await req.json();

    const model = new ChatOpenAI({
      modelName: "gpt-4o-mini",
      apiKey: process.env.OPENAI_API_KEY,
    });

    // 1. Supervisor Decision
    const supervisorPrompt = `
      You are a Travel Supervisor. Decide which agent should handle this request: "${message}".
      
      Available Agents:
      - Planner: For general trip planning, itineraries, and step-by-step workflows.
      - Reviewer: For analyzing customer reviews and ratings.
      - Flight: For flight searches and comparisons.
      - Hotel: For hotel recommendations and reservations.
      
      Respond with ONLY the agent name (Planner, Reviewer, Flight, or Hotel).
    `;
    
    const decision = await model.invoke(supervisorPrompt);
    const decisionText = decision.content.toString().trim().toLowerCase();

    let result;
    let agentType = "reviewer"; // Default

    // 2. Delegate to selected agent with robust matching
    if (decisionText.includes("planner")) {
      result = await plannerAgent(message, model);
      agentType = "planner";
    } else if (decisionText.includes("flight")) {
      result = await flightAgent(message, model);
      agentType = "flight";
    } else if (decisionText.includes("hotel")) {
      result = await hotelAgent(message, model);
      agentType = "hotel";
    } else {
      result = await reviewerAgent(message, model);
      agentType = "reviewer";
    }

    // 3. Sanitization & Deduplication Logic
    // Remove repeated paragraphs or sentences often seen in LLM outputs
    const sanitize = (text: string) => {
      const paragraphs = text.split("\n\n");
      const uniqueParagraphs = Array.from(new Set(paragraphs));
      return uniqueParagraphs.join("\n\n");
    };

    const sanitizedResult = sanitize(result.toString());

    return NextResponse.json({
      agent: agentType,
      content: sanitizedResult,
      structuredData: agentType === "flight" ? {
        airline: "Global Airways",
        price: "850",
        departureCode: "DXB",
        arrivalCode: "LHR",
        class: "Premium Economy",
        duration: "7h 45m",
        stops: "Direct"
      } : agentType === "hotel" ? {
        name: "The Obsidian Grand",
        price: "299",
        rating: "4.9",
        location: "Central District",
        image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&q=80&w=800"
      } : null
    });

  } catch (error: any) {
    console.error("API Error:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
