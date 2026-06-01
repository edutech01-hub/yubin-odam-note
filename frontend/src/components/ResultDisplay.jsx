import { useState } from 'react';
import styles from './ResultDisplay.module.css';

/**
 * @param {{ results: object }} props
 */
export default function ResultDisplay({ results }) {
  const [revealedAnswers, setRevealedAnswers] = useState({});
  const [revealedBlanks, setRevealedBlanks] = useState({});

  const toggleAnswer = (key) =>
    setRevealedAnswers((prev) => ({ ...prev, [key]: !prev[key] }));

  const toggleBlank = (key) =>
    setRevealedBlanks((prev) => ({ ...prev, [key]: !prev[key] }));

  return (
    <div className={styles.container}>

      {/* 분석 결과 */}
      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>🔍 문제 분석 결과</h2>
        <div className={styles.card}>
          <div className={styles.topicBadge}>📌 {results.topic}</div>
          <p className={styles.analysisText}>{results.originalAnalysis}</p>
        </div>
      </section>

      {/* 핵심 개념 */}
      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>💡 핵심 개념</h2>
        <div className={styles.card}>
          <div className={styles.conceptChips}>
            {results.concepts?.map((c, i) => (
              <span key={i} className={styles.chip}>🍀 {c}</span>
            ))}
          </div>
          <div className={styles.divider} />
          <p className={styles.conceptSummary}>{results.conceptSummary}</p>
        </div>
      </section>

      {/* 유사 문제 */}
      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>
          📝 유사 문제 ({results.similarProblems?.length}개)
        </h2>
        <div className={styles.problemList}>
          {results.similarProblems?.map((p, i) => (
            <div key={i} className={styles.problemCard}>
              <div className={styles.problemHeader}>
                <span className={styles.problemNum}>문제 {p.number || i + 1}</span>
                <span className={styles.problemType}>{p.type}</span>
              </div>
              <p className={styles.questionText}>{p.question}</p>
              {p.options && p.options.length > 0 && (
                <ul className={styles.optionList}>
                  {p.options.map((opt, j) => (
                    <li key={j} className={styles.optionItem}>{opt}</li>
                  ))}
                </ul>
              )}
              <button
                className={`${styles.revealBtn} ${revealedAnswers[i] ? styles.revealed : ''}`}
                onClick={() => toggleAnswer(i)}
              >
                {revealedAnswers[i] ? '🙈 정답 숨기기' : '✅ 정답 보기'}
              </button>
              {revealedAnswers[i] && (
                <div className={styles.answerBox}>
                  <div className={styles.answerLabel}>정답</div>
                  <div className={styles.answerText}>{p.answer}</div>
                  {p.explanation && (
                    <>
                      <div className={styles.answerLabel} style={{ marginTop: 10 }}>해설</div>
                      <div className={styles.explanationText}>{p.explanation}</div>
                    </>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* 빈칸 뚫기 문제 */}
      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>✏️ 빈칸 채우기 (10개)</h2>
        <div className={styles.blankList}>
          {results.fillInTheBlanks?.map((b, i) => (
            <div key={i} className={styles.blankCard}>
              <div className={styles.blankNum}>Q{b.number || i + 1}</div>
              <p className={styles.blankQuestion}>{b.question}</p>
              <button
                className={`${styles.revealBtn} ${revealedBlanks[i] ? styles.revealed : ''}`}
                onClick={() => toggleBlank(i)}
              >
                {revealedBlanks[i] ? '🙈 숨기기' : '💬 정답 보기'}
              </button>
              {revealedBlanks[i] && (
                <div className={styles.blankAnswer}>💚 {b.answer}</div>
              )}
            </div>
          ))}
        </div>
      </section>

    </div>
  );
}
