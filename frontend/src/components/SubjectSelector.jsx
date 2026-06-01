import styles from './SubjectSelector.module.css';

const SUBJECT_CONFIG = {
  국어: { emoji: '📖', color: '#ff8a80', bg: '#fff3f3' },
  영어: { emoji: '🔤', color: '#448aff', bg: '#f0f4ff' },
  수학: { emoji: '📐', color: '#ff9100', bg: '#fff8f0' },
  과학: { emoji: '🔬', color: '#aa00ff', bg: '#f8f0ff' },
  역사: { emoji: '🏛️', color: '#795548', bg: '#fdf5f0' }
};

/**
 * @param {{ subjects: string[], selected: string, onSelect: (s:string)=>void }} props
 */
export default function SubjectSelector({ subjects, selected, onSelect }) {
  return (
    <div className={styles.wrapper}>
      <h2 className={styles.label}>🎯 과목 선택</h2>
      <div className={styles.grid}>
        {subjects.map((subject) => {
          const cfg = SUBJECT_CONFIG[subject];
          const active = selected === subject;
          return (
            <button
              key={subject}
              className={`${styles.btn} ${active ? styles.active : ''}`}
              style={{
                '--btn-color': cfg.color,
                '--btn-bg': cfg.bg,
                borderColor: active ? cfg.color : 'transparent'
              }}
              onClick={() => onSelect(subject)}
            >
              <span className={styles.emoji}>{cfg.emoji}</span>
              <span className={styles.name}>{subject}</span>
              {active && <span className={styles.check}>✓</span>}
            </button>
          );
        })}
      </div>
    </div>
  );
}
