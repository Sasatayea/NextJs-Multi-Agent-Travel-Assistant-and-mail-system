import { ChatOpenAI } from "@langchain/openai";

/**
 * Hotel Agent: Searches and recommends hotels based on budget, location, and ratings.
 */
export async function hotelAgent(hotelDetails: string, model: ChatOpenAI) {
  console.log(`Hotel Agent: Searching for hotels: ${hotelDetails}...`);
  const response = await model.invoke(
    `You are a Hotel Reservation Agent. Your task is to recommend hotels based on these requirements: ${hotelDetails}.
    
    Filter by budget, location, and ratings. Provide detailed recommendations and logical next steps for reservation.`
  );
  return response.content;
}
