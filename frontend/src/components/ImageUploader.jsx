import { useRef, useState } from 'react';
import styles from './ImageUploader.module.css';

/**
 * @param {{ onUpload: (file: File)=>void, preview: string|null }} props
 */
export default function ImageUploader({ onUpload, preview }) {
  const inputRef = useRef(null);
  const [dragging, setDragging] = useState(false);

  const handleFile = (file) => {
    if (file && file.type.startsWith('image/')) onUpload(file);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setDragging(false);
    handleFile(e.dataTransfer.files[0]);
  };

  return (
    <div className={styles.wrapper}>
      <h2 className={styles.label}>📷 문제 사진 업로드</h2>
      <div
        className={`${styles.dropzone} ${dragging ? styles.dragging : ''} ${preview ? styles.hasImage : ''}`}
        onClick={() => inputRef.current.click()}
        onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
        onDragLeave={() => setDragging(false)}
        onDrop={handleDrop}
      >
        {preview ? (
          <div className={styles.previewWrap}>
            <img src={preview} alt="업로드된 문제" className={styles.previewImg} />
            <div className={styles.changeHint}>🔄 클릭하여 변경</div>
          </div>
        ) : (
          <div className={styles.placeholder}>
            <span className={styles.uploadIcon}>📸</span>
            <p className={styles.uploadText}>사진을 여기에 끌어다 놓거나<br />클릭해서 업로드하세요</p>
            <p className={styles.uploadHint}>JPG, PNG, GIF 지원 · 최대 10MB</p>
          </div>
        )}
      </div>
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        className={styles.hiddenInput}
        onChange={(e) => handleFile(e.target.files[0])}
      />
    </div>
  );
}
