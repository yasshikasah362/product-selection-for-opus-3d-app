import { GoogleGenAI } from "@google/genai";

// Ensure the API_KEY is available in the environment variables
const apiKey = process.env.API_KEY;
if (!apiKey) {
  throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey });

/**
 * Sends the list of selected product names to the Gemini API for analysis.
 * @param productNames - An array of strings representing the names of selected products.
 * @returns A promise that resolves to a creative, friendly summary of the selections.
 */
export const analyzeSelections = async (productNames: string[]): Promise<string> => {
  if (productNames.length === 0) {
    return "No products were selected.";
  }

  const prompt = `
    You are a cheerful and insightful shopping curator. A user has selected a collection of products. 
    Your task is to provide a short, fun, and encouraging analysis of their choices. 
    Make it sound personal and positive. Mention a few of the items to show you've paid attention.
    Do not just list the items. Conclude with a friendly closing remark.

    Here are the products the user selected:
    - ${productNames.join('\n- ')}

    Please generate the summary now.
  `;

  try {
    const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt,
    });
    return response.text;
  } catch (error) {
    console.error("Error calling Gemini API:", error);
    throw new Error("Failed to get analysis from AI. Please check your connection or API key.");
  }
};
