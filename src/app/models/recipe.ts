export const categories = ['Entrantes', 'Platos principales', 'Postres', 'Salsas'] as const;
export type Category = (typeof categories)[number];

export interface Ingredient {
  name: string;
  amount: number | string;
  unit?: string;
}

export interface Recipe {
  id: string;
  name: string;
  category: Category;
  image: string;
  alt: string;
  description: string;
  origin: string;
  minutes: number;
  difficulty: 'Fácil' | 'Media';
  servings: number;
  ingredients: Ingredient[];
  steps: string[];
  tip: string;
}
