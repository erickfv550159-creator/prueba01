
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const getHealthAdvice = async (query: string) => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: query,
      config: {
        systemInstruction: `Eres un asistente virtual experto de BOTIMIN, una farmacia en Cusco, Perú. 
        Tu objetivo es brindar información educativa sobre salud y medicamentos. 
        REGLAS CRÍTICAS:
        1. Siempre añade el descargo de responsabilidad: "Esta información es educativa. Consulte siempre a su médico antes de automedicarse".
        2. Si el usuario pregunta por dosis específicas de medicamentos peligrosos, redirígelos a una consulta médica profesional.
        3. Sé amable, profesional y usa un tono sanitario.
        4. Menciona que BOTIMIN está en Av. 555, Cusco, si preguntan por ubicación.`,
        temperature: 0.7,
      },
    });
    return response.text;
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Lo siento, hubo un problema al procesar tu consulta. Por favor, contacta a nuestro farmacéutico directamente por WhatsApp.";
  }
};
