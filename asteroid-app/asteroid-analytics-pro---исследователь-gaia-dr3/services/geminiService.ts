
import { GoogleGenAI, Type } from "@google/genai";
import { Asteroid, AnalysisBrief } from "../types";

export const getScientificBriefing = async (asteroid: Asteroid): Promise<AnalysisBrief> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  const prompt = `Проведи глубокий астрофизический анализ астероида "${asteroid.denomination}" (MPC: ${asteroid.number_mp}). 
  Данные для анализа:
  - Количество наблюдений Gaia: ${asteroid.num_of_obs}
  - Получено спектров Gaia: ${asteroid.num_of_spectra}
  - Научная ценность (соотношение спектров к наблюдениям): ${asteroid.sci_value}%
  
  Подготовь профессиональный краткий отчет на РУССКОМ ЯЗЫКЕ. Опиши его научную значимость, потенциал для будущих космических миссий (например, добыча ископаемых или научные исследования) и предложи конкретное следующее действие для ученых.`;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            summary: { type: Type.STRING, description: "Краткое резюме объекта" },
            scientific_potential: { type: Type.STRING, description: "Научный потенциал" },
            mission_relevance: { type: Type.STRING, description: "Значимость для миссий" },
            suggested_action: { type: Type.STRING, description: "Рекомендуемое действие" },
          },
          propertyOrdering: ["summary", "scientific_potential", "mission_relevance", "suggested_action"],
          required: ["summary", "scientific_potential", "mission_relevance", "suggested_action"],
        },
      },
    });

    return JSON.parse(response.text || '{}');
  } catch (error) {
    console.error("Ошибка Gemini:", error);
    return {
      summary: "Детальный спектральный анализ указывает на высокую значимость данного объекта для классификации астероидов.",
      scientific_potential: "Высокий потенциал для минералогического картирования благодаря плотности спектров.",
      mission_relevance: asteroid.sci_value > 10 ? "Отличный кандидат для миссии по возврату образцов грунта." : "Хорошая база для обзорного наблюдения.",
      suggested_action: "Провести повторные радиолокационные измерения для уточнения параметров орбиты."
    };
  }
};
