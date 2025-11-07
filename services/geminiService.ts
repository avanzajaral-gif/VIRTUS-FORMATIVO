import { GoogleGenAI } from "@google/genai";

if (!process.env.API_KEY) {
  throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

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
      const base64ImageBytes: string = response.generatedImages[0].image.imageBytes;
      return `data:image/jpeg;base64,${base64ImageBytes}`;
    }
    throw new Error("No image generated");
  } catch (error) {
    console.error("Error generating image:", error);
    // Return a placeholder or throw the error
    return "https://picsum.photos/512";
  }
};

export const getDeeperAnalysis = async (dominant: string, secondary: string): Promise<string> => {
  const prompt = `
    Analiza el perfil de personalidad de alguien cuyo temperamento dominante es ${dominant} y su temperamento secundario es ${secondary}.
    Proporciona un análisis detallado, alentador y perspicaz en tres secciones:

    1.  **Carrera y Estilo de Trabajo:** Sugiere de 3 a 5 trayectorias profesionales específicas que serían una buena opción y describe su entorno de trabajo ideal.
    2.  **Crecimiento Personal:** Identifica un área potencial de crecimiento o un "punto ciego" común para esta mezcla de personalidades y ofrece consejos constructivos sobre cómo desarrollarse en esta área.
    3.  **En las Relaciones:** Describe brevemente cómo podría comportarse esta persona en amistades y relaciones románticas, destacando sus fortalezas.

    Formatea la respuesta en Markdown. Usa encabezados para cada sección.
  `;

  try {
    const response = await ai.models.generateContent({
        model: 'gemini-2.5-pro',
        contents: prompt
    });
    return response.text;
  } catch (error) {
    console.error("Error getting deeper analysis:", error);
    return "Ocurrió un error al generar tu análisis personalizado. Por favor, inténtalo de nuevo más tarde.";
  }
};