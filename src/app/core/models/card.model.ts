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
  subtype?: 'Strike' | 'Grapple' | 'Submission' | 'High Risk' | 'Trademark Finisher';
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
  superstarCard?: Card;
}

export interface GameState {
  players: Player[];
  currentPlayerId: string;
  turnNumber: number;
  phase: 'PreMatch' | 'Main' | 'End';
  gameId?: string;
  isGameOver?: boolean;
  winner?: string;
}

// Sample cards for testing and deck building
export const SAMPLE_CARDS: Card[] = [
  {
    id: 'kick-1',
    title: 'Kick',
    type: 'Maneuver',
    fortitudeValue: 0,
    damageValue: 3,
    cardText: 'Perform a basic kick attack. Can be played after a successful pinning maneuver.',
    subtype: 'Strike'
  },
  {
    id: 'brass-nuks-shot-1',
    title: "Brass 'Nuks' Shot",
    type: 'Maneuver',
    fortitudeValue: 3,
    damageValue: 5,
    cardText: 'Powerful offense requiring higher fortitude.',
    subtype: 'Strike'
  },
  {
    id: 'elbow-to-face-1',
    title: 'Elbow to the Face',
    type: 'Reversal',
    fortitudeValue: 0,
    damageValue: 2,
    cardText: 'Defensive reversal for maneuvers with 7D or less.',
  },
  {
    id: 'wheelbarrow-slam-1',
    title: 'Wheelbarrow Slam',
    type: 'Maneuver',
    fortitudeValue: 0,
    damageValue: 3,
    cardText: 'Overturn 1 card when successfully played.',
    effects: [{ mandatory: true, description: 'Overturn 1 card' }],
    subtype: 'High Risk'
  },
  // Add more cards as needed...
];