import type { CellValue, Position } from "../types/gameTypes";

// Функция проверки победы
export const checkWinner = (
  board: CellValue[][],
  lastMove: Position // [row, col] - последний ход
): Position[] | null => {
  const [lastRow, lastCol] = lastMove;
  const player = board[lastCol][lastRow]; // Чья фишка была поставлена

  if (!player) return null; // Если ячейка пустая - выходим

  // Проверяем все 4 направления
  const directions = [
    [0, 1], // Горизонталь →
    [1, 0], // Вертикаль ↓
    [1, 1], // Диагонал \
    [1, -1], // Диагонал /
  ];

  for (const [dx, dy] of directions) {
    const winningLine = checkLine(board, lastRow, lastCol, dx, dy, player);
    if (winningLine) {
      return winningLine;
    }
  }

  return null; // Победителя нет
};

// Проверяем линию в одном направлении
const checkLine = (
  board: CellValue[][],
  startRow: number,
  startCol: number,
  dx: number,
  dy: number,
  player: CellValue
): Position[] | null => {
  const winningLine: Position[] = [];

  // Идём в обе стороны от последнего хода
  for (let i = -3; i <= 3; i++) {
    const row = startRow + i * dx;
    const col = startCol + i * dy;

    // Проверяем что не вышли за границы поля
    if (row >= 0 && row < 6 && col >= 0 && col < 7) {
      // Если фишка того же игрока - добавляем в линию
      if (board[col][row] === player) {
        winningLine.push([row, col]);
      } else {
        // Если прервалось - очищаем линию
        if (winningLine.length < 4) {
          winningLine.length = 0;
        }
      }
    }
  }

  // Если нашли 4 подряд - возвращаем позиции
  return winningLine.length >= 4 ? winningLine : null;
};
