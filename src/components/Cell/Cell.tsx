import type { CellValue } from "../../types/gameTypes";
import styles from "./styles.module.scss";

interface CellProps {
  value: CellValue;
  row: number;
  col: number;
}

const Cell: React.FC<CellProps> = ({ value, row, col }) => {
  return (
    <div
      className={`${styles.cell} ${value ? styles[value] : styles.empty}`} 
      data-testid={`cell-${row}-${col}`}
    >
      {value && <div className={`${styles.piece} ${styles[value]}`} />}
    </div>
  );
};
export default Cell;
