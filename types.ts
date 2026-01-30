
export interface GameState {
  status: 'START' | 'PLAYING' | 'GAMEOVER';
  score: number;
  distance: number;
  speed: number;
  maxSpeed: number;
}

export interface Obstacle {
  id: number;
  x: number;
  y: number;
  width: number;
  height: number;
  speed: number;
  type: 'CAR' | 'BARRIER';
  color: string;
}

export interface RaceSummary {
  rank: string;
  commentary: string;
}
