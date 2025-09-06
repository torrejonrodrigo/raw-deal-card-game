// src/app/core/models/card.model.ts

export type CardType = 'Maneuver' | 'Reversal' | 'Action' | 'Hybrid' | 'PreMatch' | 'MidMatch' | 'Superstar';

export interface CardEffect {
  mandatory: boolean;
  description: string;
}

export interface Card {
  id: string;
  title: string;
  type: CardType;
  fortitudeValue: number;
  damageValue: number;
  stunValue?: number;
  cardText: string;
  superstarSpecific?: string[];
  unique?: boolean;
  universallyUnique?: boolean;
  restrictedModification?: boolean;
  multi?: boolean;
  active?: boolean;
  permanent?: boolean;
  throwback?: boolean;
  effects?: CardEffect[];
}

export interface Player {
  id: string;
  name: string;
  hand: Card[];
  ringArea: Card[];
  ringsidePile: Card[];
  arsenal: Card[];
  backlashDeck: Card[];
  backstageArea: Card[];
  fortitudeRating: number;
  arsenalIndex: number;
}

export interface GameState {  
  players: Player[];
  currentPlayerId: string;
  turnNumber: number;
  phase: 'PreMatch' | 'Main' | 'End';
  gameId?: number;
}