import { GoogleGenAI, Type } from "@google/genai";
import { UserInput, CoffeeRecommendation } from "../types";

// Initialize Gemini Client
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const MODEL_NAME = "gemini-2.5-flash";

export const getCoffeeRecommendation = async (input: UserInput): Promise<CoffeeRecommendation> => {
  const prompt = `
    사용자의 현재 상태를 기반으로 가장 완벽한 커피 원두를 하나 추천해주세요.
    
    [사용자 정보]
    - 기분/상태: ${input.mood}
    - 현재 날씨: ${input.weather}
    - 오늘 할 일: ${input.tasks}

    [요청사항]
    1. 커피 원두는 반드시 '국가'와 '구체적인 지역/농장' 이름을 포함해야 합니다. (예: 에티오피아 예가체프 아리차, 과테말라 안티구아, 파나마 게이샤 등)
    2. 일반적인 '아메리카노', '라떼' 등의 메뉴가 아니라, 핸드드립용 '원두(Single Origin Bean)'를 추천해주세요.
    3. 왜 이 커피가 현재 상황에 맞는지 구체적이고 감성적인 이유를 설명해주세요.
    4. 맛 프로필(Flavor Profile)은 1에서 5점 척도로 평가해주세요.
  `;

  const response = await ai.models.generateContent({
    model: MODEL_NAME,
    contents: prompt,
    config: {
      systemInstruction: "당신은 세계 최고의 커피 소믈리에이자 바리스타입니다. 커피에 대한 해박한 지식을 가지고 있으며, 사용자의 감성과 상황에 딱 맞는 스페셜티 커피를 추천하는 능력이 탁월합니다. 말투는 정중하고 부드러운 전문가 톤을 유지하세요.",
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          beanName: { type: Type.STRING, description: "Full name of the coffee bean (Country + Region/Farm)" },
          originCountry: { type: Type.STRING, description: "Country of origin" },
          region: { type: Type.STRING, description: "Specific region or farm" },
          roastLevel: { type: Type.STRING, description: "Recommended roast level (Light, Medium, Dark)" },
          tastingNotes: { 
            type: Type.ARRAY, 
            items: { type: Type.STRING },
            description: "3-5 key flavor notes"
          },
          reasoning: { type: Type.STRING, description: "Explanation of why this coffee fits the user's mood and situation" },
          brewingTip: { type: Type.STRING, description: "Specific brewing advice for this bean" },
          flavorProfile: {
            type: Type.OBJECT,
            properties: {
              acidity: { type: Type.INTEGER, description: "1-5 scale" },
              body: { type: Type.INTEGER, description: "1-5 scale" },
              sweetness: { type: Type.INTEGER, description: "1-5 scale" },
              bitterness: { type: Type.INTEGER, description: "1-5 scale" },
              aroma: { type: Type.INTEGER, description: "1-5 scale" },
            },
            required: ["acidity", "body", "sweetness", "bitterness", "aroma"]
          }
        },
        required: ["beanName", "originCountry", "region", "roastLevel", "tastingNotes", "reasoning", "brewingTip", "flavorProfile"]
      }
    }
  });

  const jsonText = response.text;
  if (!jsonText) {
    throw new Error("No response from Gemini");
  }

  try {
    const data = JSON.parse(jsonText) as CoffeeRecommendation;
    return data;
  } catch (error) {
    console.error("Failed to parse Gemini response", error);
    throw new Error("Failed to process recommendation");
  }
};