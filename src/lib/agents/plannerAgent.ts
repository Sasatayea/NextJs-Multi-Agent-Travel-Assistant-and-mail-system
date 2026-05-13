import { ChatOpenAI } from "@langchain/openai";

/**
 * Planner Agent: Responsible for analyzing the travel request and breaking it down.
 */
export async function plannerAgent(userRequest: string, model: ChatOpenAI) {
  console.log("Planner Agent: Analyzing request...");
  const response = await model.invoke(
    `You are a Planning Agent. Your task is to analyze the following travel request and break it into actionable steps (e.g., flight search, hotel search, review check).
    Request: ${userRequest}
    
    Provide a clear, step-by-step travel workflow.`
  );
  return response.content;
}
