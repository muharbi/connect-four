import { useState } from "react";
import type { CellValue, GameStatus } from "../../types/gameTypes";
import Cell from "../Cell/Cell";
import styles from "./styles.module.scss";
import { checkWinner } from "../../utils/gameLogic";
import { validator } from "../../utils/validator";

const ROWS = 6;
const COLS = 7;

const ConnectFour: React.FC = () => {
  const [board, setBoard] = useState<CellValue[][]>(
    Array(COLS)
      .fill(null)
      .map(() => Array(ROWS).fill(null))
  );

  const [currentPlayer, setCurrentPlayer] = useState<"red" | "yellow">("red");
  const [gameStatus, setGameStatus] = useState<GameStatus>("pending");
  const [winner, setWinner] = useState<"red" | "yellow" | null>(null);

  // ПЕРЕНЕСЛИ ВНУТРЬ КОМПОНЕНТА
  const testValidator = () => {
    const testMoves = [1, 2, 1, 2, 1, 2, 1]; // Красные выигрывают по вертикали
    const result = validator(testMoves);
    console.log("Validator result:", result);
  };

  const handleRestart = () => {
    setBoard(
      Array(COLS)
        .fill(null)
        .map(() => Array(ROWS).fill(null))
    );
    setCurrentPlayer("red");
    setGameStatus("pending");
    setWinner(null);
  };

  const handleColumnClick = (colIndex: number) => {
    if (gameStatus !== "pending") return;

    const column = board[colIndex];
    let emptyRowIndex = -1;
    for (let i = column.length - 1; i >= 0; i--) {
      if (column[i] === null) {
        emptyRowIndex = i;
        break;
      }
    }

    if (emptyRowIndex === -1) {
      console.log("Колонка заполнена!");
      return;
    }

    const newBoard = [...board];
    newBoard[colIndex] = [...column];
    newBoard[colIndex][emptyRowIndex] = currentPlayer;

    const winningLine = checkWinner(newBoard, [emptyRowIndex, colIndex]);

    if (winningLine) {
      setGameStatus("win");
      setWinner(currentPlayer);
      console.log(`🎉 Победил ${currentPlayer}!`, winningLine);
    } else {
      const isBoardFull = newBoard.every((column) =>
        column.every((cell) => cell !== null)
      );
      if (isBoardFull) {
        setGameStatus("draw");
        console.log("🤝 Ничья!");
      }
    }

    setBoard(newBoard);

    if (gameStatus === "pending") {
      setCurrentPlayer(currentPlayer === "red" ? "yellow" : "red");
    }
  };

  return (
    <div className={styles.connectFour}>
      <h1>Connect Four</h1>

      <div className={styles.gameStatus}>
        {gameStatus === "pending" && `Сейчас ходит: ${currentPlayer}`}
        {gameStatus === "win" && `🎉 Победил: ${winner}!`}
        {gameStatus === "draw" && "🤝 Ничья!"}
      </div>

      <div className={styles.board}>
        {board.map((column, colIndex) => (
          <div
            key={colIndex}
            className={styles.column}
            onClick={() => handleColumnClick(colIndex)}
          >
            {column.map((cell, rowIndex) => (
              <Cell
                key={`${colIndex}-${rowIndex}`}
                value={cell}
                row={rowIndex}
                col={colIndex}
              />
            ))}
          </div>
        ))}
      </div>

      <button className={styles.restartBtn} onClick={handleRestart}>
        {gameStatus === "pending" ? "Новая игра" : "Играть снова"}
      </button>

      {/* Кнопка теперь работает */}
      <button onClick={testValidator} style={{ marginLeft: "10px" }}>
        Тест валидатора
      </button>
    </div>
  );
};

export default ConnectFour;
