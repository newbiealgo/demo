
export type Industry = 'Bollywood' | 'Tollywood' | 'Kollywood' | 'Sandalwood' | 'Hollywood';

export interface Movie {
  id: number;
  title: string;
  industry: Industry;
  posterUrl: string;
  genres: string[];
  director: string;
  leadActors: string[];
  description: string;
  rating: number;
  year: number;
}
