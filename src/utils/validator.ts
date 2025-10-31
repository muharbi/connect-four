import type {
  GameStep,
  CellValue,
  Position,
  GameStatus,
} from "../types/gameTypes";

export const validator = (moves: number[]): Record<string, GameStep> => {
  const result: Record<string, GameStep> = {};

  let board: CellValue[][] = Array(7)
    .fill(null)
    .map(() => Array(6).fill(null));

  // Начальное состояние (step_0)
  result["step_0"] = {
    player_1: [],
    player_2: [],
    board_state: "waiting" as GameStatus, // Явно указываем тип
  };

  // Обрабатываем каждый ход
  for (let i = 0; i < moves.length; i++) {
    const columnIndex = moves[i];

    if (columnIndex < 0 || columnIndex > 6) continue;

    const rowIndex = findEmptyRow(board, columnIndex);

    if (rowIndex !== -1) {
      const player = i % 2 === 0 ? "player_1" : "player_2";
      const color = i % 2 === 0 ? "red" : "yellow";

      board[columnIndex][rowIndex] = color;

      const player1Positions: Position[] = [];
      const player2Positions: Position[] = [];

      for (let col = 0; col < 7; col++) {
        for (let row = 0; row < 6; row++) {
          if (board[col][row] === "red") {
            player1Positions.push([row, col]);
          } else if (board[col][row] === "yellow") {
            player2Positions.push([row, col]);
          }
        }
      }

      // Формируем шаг
      result[`step_${i + 1}`] = {
        player_1: player1Positions,
        player_2: player2Positions,
        board_state: "pending" as GameStatus, // Явно указываем тип
      };
    }
  }

  return result;
};

const findEmptyRow = (board: CellValue[][], column: number): number => {
  for (let row = 5; row >= 0; row--) {
    if (board[column][row] === null) {
      return row;
    }
  }
  return -1;
};
