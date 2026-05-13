import { ChatOpenAI } from "@langchain/openai";

/**
 * Reviewer Agent: Collects and analyzes hotel, airline, and destination reviews.
 */
export async function reviewerAgent(target: string, model: ChatOpenAI) {
  console.log(`Reviewer Agent: Analyzing reviews for ${target}...`);
  const response = await model.invoke(
    `You are a Reviews Agent. Your task is to analyze and summarize customer feedback, ratings, and reviews for the following destination, hotel, or airline: ${target}.
    
    Provide a concise summary of the pros, cons, and overall rating.`
  );
  return response.content;
}
