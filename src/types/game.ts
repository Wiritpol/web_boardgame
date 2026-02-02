export type GameCategory = 'Party' | 'Strategy' | 'Family' | 'Cooperative' | 'Card' | 'Dice' | 'Other';

export interface Game {
  id: string;
  name: string;
  imageUrl?: string;
  category: GameCategory;
  minPlayers: number;
  maxPlayers: number;
  duration: number; // in minutes
  difficulty?: number; // 1-5 scale
  description?: string;
  isInStock: boolean;
  featured: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface GameFormData {
  name: string;
  imageUrl?: string;
  category: GameCategory;
  minPlayers: number;
  maxPlayers: number;
  duration: number;
  difficulty?: number;
  description?: string;
  isInStock: boolean;
  featured: boolean;
}
