export type CellValue = null | "red" | "yellow"; // Определяем возможные состояния ячейки
export type Position = [number, number]; // Координаты на поле (ряд, колонка)
export type GameStatus = "wathing" | "pending" | "win" | "draw"; // Состояние игры
export type Player = "player_1" | "player_2"; // игроки

export interface WinnerInfo {
  // Информация о победителе
  who: Player;
  positions: Position[];
}

export interface GameStep {
  // Состояние для валидатора
  player_1: Position[];
  player_2: Position[];
  board_state: GameStatus;
  winner?: WinnerInfo;
}
