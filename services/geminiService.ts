
import { GoogleGenAI } from "@google/genai";
import { APP_CONFIG } from "../constants";
import { StagingStyle } from "../types";

export const stageRoom = async (base64Image: string, style: StagingStyle): Promise<string> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  const mimeType = base64Image.split(';')[0].split(':')[1];
  const imageData = base64Image.split(',')[1];

  const architecturalMandate = "CRITICAL: You must preserve the existing room structure exactly. Do not change the wall colors, floor material, ceiling height, or the location/size of any doors, windows, or built-in fixtures. Only add or remove furniture and decor. The architectural 'bones' of the room must remain identical to the original image.";

  const stylePrompts: Record<StagingStyle, string> = {
    [StagingStyle.MODERN]: `Virtually stage this room in a high-end Modern style. Add sleek, low-profile furniture with clean lines. Use a mix of textures but keep the colors complementary to the existing walls. Add a large contemporary rug and minimalist wall art. ${architecturalMandate}`,
    [StagingStyle.RUSTIC]: `Virtually stage this room in a warm Rustic style. Add heavy wood furniture, leather accents, and cozy textiles. Incorporate natural elements like a jute rug and indoor plants. Ensure the furniture placement respects the original door locations. ${architecturalMandate}`,
    [StagingStyle.MINIMALIST]: `Virtually stage this room with a Minimalist aesthetic. Remove clutter and add only few pieces of essential, high-quality furniture. Focus on maximizing the sense of space while respecting the existing wall color and floor. ${architecturalMandate}`,
    [StagingStyle.INDUSTRIAL]: `Virtually stage this room in an Industrial style. Use dark metals, reclaimed wood, and Edison-bulb lighting. Add a statement leather sofa. Do not modify the architectural features of the room. ${architecturalMandate}`,
    [StagingStyle.SCANDINAVIAN]: `Virtually stage this room in a Scandinavian style. Use light-toned wood, organic shapes, and soft textiles. Keep the vibe airy and bright. Do not change the windows, doors, or wall colors. ${architecturalMandate}`,
    [StagingStyle.LUXURY]: `Virtually stage this room in a Luxury, high-end style. Add velvet seating, marble-top tables, and a plush high-pile rug. Use elegant decor pieces. The room's architecture must stay exactly as is. ${architecturalMandate}`,
    [StagingStyle.EMPTY]: `Virtually de-clutter this room. Remove all existing furniture and personal items. The result must show the room's walls, floor, and doors in their original state, perfectly clean and empty. ${architecturalMandate}`
  };

  const response = await ai.models.generateContent({
    model: APP_CONFIG.MODEL_NAME,
    contents: {
      parts: [
        {
          inlineData: {
            data: imageData,
            mimeType: mimeType,
          },
        },
        {
          text: stylePrompts[style] + " Ensure the output is a hyper-realistic, professional real estate photograph that looks like an actual staged room."
        },
      ],
    },
  });

  for (const part of response.candidates[0].content.parts) {
    if (part.inlineData) {
      return `data:image/png;base64,${part.inlineData.data}`;
    }
  }

  throw new Error("Failed to generate staged image. No image data returned.");
};
