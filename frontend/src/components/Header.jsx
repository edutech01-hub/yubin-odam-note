import styles from './Header.module.css';

/** 앱 상단 헤더 — 클로버 장식 포함 */
export default function Header() {
  return (
    <header className={styles.header}>
      <div className={styles.clovers}>
        <span className={styles.cloverBig}>🍀</span>
        <span className={styles.cloverMid}>🍀</span>
        <span className={styles.cloverSmall}>🍀</span>
      </div>
      <h1 className={styles.title}>
        <span className={styles.icon}>🍀</span>
        유빈이의 오답노트
        <span className={styles.icon}>🍀</span>
      </h1>
      <p className={styles.subtitle}>
        문제 사진을 올리면 AI가 비슷한 문제를 만들어줘요!
      </p>
      <div className={styles.decorRow}>
        {['📚', '✏️', '🔬', '📐', '🌍'].map((e, i) => (
          <span key={i} className={styles.decorIcon}>{e}</span>
        ))}
      </div>
    </header>
  );
}
