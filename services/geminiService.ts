import { GoogleGenAI, Type } from "@google/genai";
import { Platform, GeneratedPost } from '../types';

if (!process.env.API_KEY) {
  throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateSocialPosts = async (baseIdea: string, platforms: Platform[]): Promise<GeneratedPost[]> => {
  const model = 'gemini-2.5-flash';

  const prompt = `
    You are an expert social media marketing strategist. Your task is to take a core message or idea and craft compelling, platform-specific posts for the following social networks: ${platforms.join(', ')}.

    Core idea: "${baseIdea}"

    For each platform, create a post that adheres to its best practices. Consider the typical audience, tone, character limits, and use of media. Provide the post content, an array of 3-5 relevant hashtags, and a brief suggestion for a complementary visual (image or video). Ensure the output is a valid JSON array matching the provided schema.
  `;

  const responseSchema = {
    type: Type.ARRAY,
    items: {
      type: Type.OBJECT,
      properties: {
        platform: {
          type: Type.STRING,
          enum: platforms,
          description: 'The social media platform.',
        },
        content: {
          type: Type.STRING,
          description: 'The main body of the social media post, tailored for the platform.',
        },
        hashtags: {
          type: Type.ARRAY,
          items: {
            type: Type.STRING,
          },
          description: 'An array of relevant hashtags for the post, without the # symbol.',
        },
        imageSuggestion: {
          type: Type.STRING,
          description: 'A brief suggestion for a visual to accompany the post (e.g., "A photo of a person coding on a laptop").',
        },
      },
      required: ['platform', 'content', 'hashtags', 'imageSuggestion'],
    },
  };

  try {
    const response = await ai.models.generateContent({
      model: model,
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: responseSchema,
        temperature: 0.7,
      },
    });

    const jsonText = response.text.trim();
    const parsedResponse = JSON.parse(jsonText);
    
    // Sometimes the model returns a single object instead of an array if only one platform is selected.
    if (Array.isArray(parsedResponse)) {
        return parsedResponse as GeneratedPost[];
    } else if (typeof parsedResponse === 'object' && parsedResponse !== null) {
        return [parsedResponse] as GeneratedPost[];
    } else {
        throw new Error("Invalid response format from AI model.");
    }

  } catch (error) {
    console.error("Error generating content from Gemini API:", error);
    throw new Error("Failed to generate content from AI. Please check the console for details.");
  }
};

export const generateImage = async (prompt: string): Promise<string> => {
  try {
    const response = await ai.models.generateImages({
      model: 'imagen-4.0-generate-001',
      prompt: prompt,
      config: {
        numberOfImages: 1,
        outputMimeType: 'image/jpeg',
        aspectRatio: '1:1',
      },
    });

    if (response.generatedImages && response.generatedImages.length > 0) {
      return response.generatedImages[0].image.imageBytes;
    } else {
      throw new Error("No image was generated.");
    }
  } catch (error) {
    console.error("Error generating image from Gemini API:", error);
    throw new Error("Failed to generate image from AI. Please check the console for details.");
  }
};

export const generateVideo = async (prompt: string): Promise<string> => {
  try {
    let operation = await ai.models.generateVideos({
      model: 'veo-2.0-generate-001',
      prompt: prompt,
      config: {
        numberOfVideos: 1
      }
    });

    // Poll for completion, waiting 10 seconds between checks
    while (!operation.done) {
      await new Promise(resolve => setTimeout(resolve, 10000));
      operation = await ai.operations.getVideosOperation({ operation: operation });
    }

    const downloadLink = operation.response?.generatedVideos?.[0]?.video?.uri;

    if (downloadLink) {
      return downloadLink;
    } else {
      throw new Error("No video was generated or download link is missing.");
    }
  } catch (error) {
    console.error("Error generating video from Gemini API:", error);
    throw new Error("Failed to generate video from AI. Please check the console for details.");
  }
};
