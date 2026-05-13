import { GoogleGenerativeAI, GenerationConfig } from "@google/generative-ai";

export async function geminiPlanningAgent(task: string) {
    const apiKey = process.env.GEMINI_API_KEY;

    if (!apiKey) {
        console.error("❌ Gemini Error: GEMINI_API_KEY is missing");
        return { success: false, message: "GEMINI_API_KEY is missing in environment variables." };
    }

    const genAI = new GoogleGenerativeAI(apiKey);

    // Config for JSON outputs (Steps and Execution)
    const jsonConfig: GenerationConfig = {
        temperature: 0.1,
        responseMimeType: "application/json",
    };

    // Config for Markdown output (Summary)
    const textConfig: GenerationConfig = {
        temperature: 0.7,
        responseMimeType: "text/plain",
    };

    // We use "gemini-1.5-flash" (stable version)
    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

    try {
        console.log(`\n📝 Starting Plan for: "${task}"`);

        // =====================================================
        // STEP 1: Generate Plan (Using JSON Mode)
        // =====================================================
        const planningPrompt = `
        You are a planning agent. Break this task into smaller actionable steps.
        Task: ${task}
        
        Return ONLY a JSON object with this structure:
        { "steps": ["step 1", "step 2", "step 3"] }
        `;

        const planningResult = await model.generateContent({
            contents: [{ role: "user", parts: [{ text: planningPrompt }] }],
            generationConfig: jsonConfig,
        });

        const planningText = planningResult.response.text();
        const parsedPlan = JSON.parse(planningText);
        const steps = parsedPlan.steps || [];

        console.log("✅ Plan Generated:", steps);

        // =====================================================
        // STEP 2: Execute Steps (Using JSON Mode)
        // =====================================================
        const results = [];

        for (const step of steps) {
            console.log(`⏳ Executing: ${step}`);

            const executionPrompt = `
            You are an execution agent. Provide a detailed, realistic result for this step.
            Step: ${step}

            Return ONLY a JSON object with this structure:
            { "result": "detailed description of what was done" }
            `;

            const executionResult = await model.generateContent({
                contents: [{ role: "user", parts: [{ text: executionPrompt }] }],
                generationConfig: jsonConfig,
            });

            const executionText = executionResult.response.text();
            const resultData = JSON.parse(executionText);

            results.push({
                step,
                result: resultData.result || "No result provided",
            });

            console.log(`✅ Completed: ${step}`);
        }

        // =====================================================
        // STEP 3: Generate Summary (Using Text Mode)
        // =====================================================
        const summaryPrompt = `
        Create a professional final report using markdown.
        Include a Title, an introduction, a list of steps taken with their results, and a final conclusion.

        Data:
        ${JSON.stringify(results, null, 2)}
        `;

        const summaryResult = await model.generateContent({
            contents: [{ role: "user", parts: [{ text: summaryPrompt }] }],
            generationConfig: textConfig,
        });

        const summary = summaryResult.response.text();

        console.log("\n✨ Final Summary Generated");

        return {
            success: true,
            steps,
            results,
            summary,
        };

    } catch (error: any) {
        console.error("❌ Agent Error:", error.message);
        return {
            success: false,
            message: error.message || "An error occurred during agent execution",
        };
    }
}