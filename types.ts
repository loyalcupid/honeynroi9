export enum Mood {
  TIRED = '피곤함',
  EXCITED = '신남',
  CALM = '차분함',
  STRESSED = '스트레스',
  FOCUSED = '집중필요',
  HAPPY = '행복함',
  MELANCHOLY = '우울함'
}

export enum Weather {
  SUNNY = '맑음',
  CLOUDY = '흐림',
  RAINY = '비',
  SNOWY = '눈',
  HOT = '무더위',
  COLD = '추움',
  WINDY = '바람'
}

export interface UserInput {
  mood: Mood;
  weather: Weather;
  tasks: string;
}

export interface FlavorProfile {
  acidity: number;   // 1-5
  body: number;      // 1-5
  sweetness: number; // 1-5
  bitterness: number;// 1-5
  aroma: number;     // 1-5
}

export interface CoffeeRecommendation {
  beanName: string;         // e.g., Ethiopia Yirgacheffe Aricha
  originCountry: string;    // e.g., Ethiopia
  region: string;           // e.g., Yirgacheffe
  roastLevel: string;       // e.g., Light-Medium
  tastingNotes: string[];   // e.g., ["Jasmine", "Bergamot"]
  reasoning: string;        // Why this fits the user input
  brewingTip: string;       // Specific brewing advice
  flavorProfile: FlavorProfile;
}