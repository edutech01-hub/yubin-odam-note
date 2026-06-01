import { useState } from 'react';
import Header from './components/Header';
import SubjectSelector from './components/SubjectSelector';
import ImageUploader from './components/ImageUploader';
import ProblemCountSelector from './components/ProblemCountSelector';
import ResultDisplay from './components/ResultDisplay';
import styles from './App.module.css';

const SUBJECTS = ['국어', '영어', '수학', '과학', '역사'];
const PROBLEM_COUNTS = [1, 3, 5, 10];

export default function App() {
  const [selectedSubject, setSelectedSubject] = useState('');
  const [uploadedImage, setUploadedImage] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [problemCount, setProblemCount] = useState(5);
  const [isLoading, setIsLoading] = useState(false);
  const [results, setResults] = useState(null);
  const [error, setError] = useState(null);

  const handleImageUpload = (file) => {
    setUploadedImage(file);
    const reader = new FileReader();
    reader.onloadend = () => setImagePreview(reader.result);
    reader.readAsDataURL(file);
    setResults(null);
    setError(null);
  };

  const handleAnalyze = async () => {
    if (!selectedSubject) { setError('과목을 먼저 선택해주세요! 🎯'); return; }
    if (!uploadedImage) { setError('문제 사진을 업로드해주세요! 📷'); return; }

    setIsLoading(true);
    setError(null);
    setResults(null);

    try {
      const formData = new FormData();
      formData.append('image', uploadedImage);
      formData.append('subject', selectedSubject);
      formData.append('problemCount', String(problemCount));

      const response = await fetch('/api/analyze', {
        method: 'POST',
        body: formData
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.error || '분석에 실패했습니다.');
      }

      setResults(data.data);
      setTimeout(() => {
        document.getElementById('results')?.scrollIntoView({ behavior: 'smooth' });
      }, 100);

    } catch (err) {
      setError(err.message || '네트워크 오류가 발생했습니다.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleReset = () => {
    setSelectedSubject('');
    setUploadedImage(null);
    setImagePreview(null);
    setProblemCount(5);
    setResults(null);
    setError(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className={styles.app}>
      {/* 배경 클로버 장식 */}
      <div className={styles.bgClovers} aria-hidden="true">
        {['🍀','🍀','🍀','🍀','🍀','🍀'].map((c, i) => (
          <span key={i} className={styles[`bgClover${i + 1}`]}>{c}</span>
        ))}
      </div>

      <Header />

      <main className={styles.main}>
        <div className={styles.setupCard}>
          <SubjectSelector
            subjects={SUBJECTS}
            selected={selectedSubject}
            onSelect={setSelectedSubject}
          />
          <ImageUploader
            onUpload={handleImageUpload}
            preview={imagePreview}
          />
          <ProblemCountSelector
            counts={PROBLEM_COUNTS}
            selected={problemCount}
            onSelect={setProblemCount}
          />

          {error && (
            <div className={styles.errorBox}>
              ⚠️ {error}
            </div>
          )}

          <button
            className={styles.generateBtn}
            onClick={handleAnalyze}
            disabled={isLoading}
          >
            {isLoading ? (
              <><span className={styles.spinner}>🔄</span> AI가 문제를 분석하는 중...</>
            ) : (
              <>🍀 문제 생성하기</>
            )}
          </button>

          {isLoading && (
            <div className={styles.loadingHint}>
              GPT-4o가 열심히 문제를 만들고 있어요 ✨ 잠시만 기다려주세요!
            </div>
          )}
        </div>

        {results && (
          <div id="results">
            <div className={styles.resultHeader}>
              <h2 className={styles.resultTitle}>
                🎉 분석 완료! ({selectedSubject})
              </h2>
              <button className={styles.resetBtn} onClick={handleReset}>
                🔁 다시 시작
              </button>
            </div>
            <ResultDisplay results={results} />
          </div>
        )}
      </main>

      <footer className={styles.footer}>
        🍀 유빈이의 오답노트 · AI 문제 생성기
      </footer>
    </div>
  );
}
