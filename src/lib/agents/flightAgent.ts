import { ChatOpenAI } from "@langchain/openai";

/**
 * Flight Agent: Searches for available flights and compares options.
 */
export async function flightAgent(flightDetails: string, model: ChatOpenAI) {
  console.log(`Flight Agent: Searching for flights: ${flightDetails}...`);
  const response = await model.invoke(
    `You are a Flight Agent. Your task is to search for and compare flight options based on these details: ${flightDetails}.
    
    Consider price, duration, and airlines. Return the best flight recommendations.`
  );
  return response.content;
}
