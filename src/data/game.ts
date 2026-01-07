export type GameType = "flappy" | "mario" | "puzzle";

export interface GameItem {
  title: string;
  desc: string;
  color: string;
  type: GameType;
}
