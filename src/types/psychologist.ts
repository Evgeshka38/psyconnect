export interface Review {
  reviewer: string;
  rating: number;
  comment: string;
}

export interface Psychologist {
  _id: string;
  name: string;
  avatar_url: string;
  specialization: string[];
  approaches: string[];
  languages: string[];
  price_per_hour: number;
  experience_years: number;
  rating: number;
  reviews: Review[];
  about: string;
  conditions: string[];
  initial_consultation: boolean;
}

export type PsychologistPreview = Pick<Psychologist, '_id' | 'name' | 'avatar_url'>;

export interface PsychologistsResponse {
  items: Psychologist[];
  total?: number;
}
