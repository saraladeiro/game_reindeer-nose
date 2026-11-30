export type GameScreen =
  | 'start'
  | 'memorize'
  | 'blindfold'
  | 'result'
  | 'ranking';

export interface PointCm {
  xCm: number;
  yCm: number;
}

export interface TurnResult {
  playerIndex: number;
  playerName: string;
  targetCm: PointCm;
  placedCm: PointCm;
  relativeCm: PointCm;
  distanceCm: number;
  rawDistanceCm: number;
}

export interface RankedTurn extends TurnResult {
  rank: number;
  orderNumber: number;
}

export const CARD_WIDTH_CM = 50;
export const CARD_HEIGHT_CM = 70;
export const BASE_SNOUT_CM: PointCm = { xCm: 25, yCm: 39 };
export const MAX_PLAYERS = 10;
export const MIN_PLAYERS = 1;
