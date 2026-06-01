import styles from './ProblemCountSelector.module.css';

/**
 * @param {{ counts: number[], selected: number, onSelect: (n:number)=>void }} props
 */
export default function ProblemCountSelector({ counts, selected, onSelect }) {
  return (
    <div className={styles.wrapper}>
      <h2 className={styles.label}>🔢 생성할 문제 개수</h2>
      <div className={styles.row}>
        {counts.map((n) => (
          <button
            key={n}
            className={`${styles.btn} ${selected === n ? styles.active : ''}`}
            onClick={() => onSelect(n)}
          >
            <span className={styles.num}>{n}</span>
            <span className={styles.unit}>개</span>
          </button>
        ))}
      </div>
    </div>
  );
}
