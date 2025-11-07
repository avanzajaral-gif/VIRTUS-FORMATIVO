export enum Temperament {
  Choleric = 'Colérico',
  Sanguine = 'Sanguíneo',
  Melancholic = 'Melancólico',
  Phlegmatic = 'Flemático',
}

export interface Answer {
  text: string;
  temperament: Temperament;
}

export interface Question {
  question: string;
  answers: Answer[];
}

export type Scores = {
  [key in Temperament]: number;
};

export interface TemperamentInfo {
  name: Temperament;
  color: string;
  description: string;
  keywords: string[];
  imagePrompt: string;
}