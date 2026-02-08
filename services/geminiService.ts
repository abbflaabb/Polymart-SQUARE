
import { GoogleGenAI } from "@google/genai";

const API_KEY = process.env.API_KEY || 'AIzaSyCNISpimncC1zgDzMhd6EA4NyLkX_L-ewE';

/**
 * Image Processing Service
 * Uses gemini-2.5-flash-image for high-quality outpainting.
 */
export const makeImageSquare = async (base64Image: string, mimeType: string): Promise<string> => {
  if (!API_KEY) throw new Error("API Key is missing.");
  const ai = new GoogleGenAI({ apiKey: API_KEY });
  
  const response = await ai.models.generateContent({
    model: 'gemini-2.5-flash-image',
    contents: {
      parts: [
        {
          inlineData: {
            data: base64Image.split(',')[1],
            mimeType: mimeType,
          },
        },
        {
          text: "Convert this image into a square 1:1 aspect ratio by outpainting the background. Do not crop or stretch the central text or the main subject. Extend the environment naturally (e.g., Minecraft sky/terrain) to make it a perfect square suitable for a Polymart icon.",
        },
      ],
    },
    config: {
      imageConfig: { aspectRatio: "1:1" }
    }
  });

  let imageUrl: string | null = null;
  if (response.candidates && response.candidates[0].content.parts) {
    for (const part of response.candidates[0].content.parts) {
      if (part.inlineData) {
        imageUrl = `data:image/png;base64,${part.inlineData.data}`;
        break;
      }
    }
  }
  if (!imageUrl) throw new Error("Failed to generate image.");
  return imageUrl;
};
