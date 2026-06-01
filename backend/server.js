require('dotenv').config();
const express = require('express');
const cors = require('cors');
const multer = require('multer');
const OpenAI = require('openai');

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors({ origin: 'http://localhost:5173' }));
app.use(express.json());

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 10 * 1024 * 1024 },
  fileFilter: (_req, file, cb) => {
    if (file.mimetype.startsWith('image/')) cb(null, true);
    else cb(new Error('이미지 파일만 업로드 가능합니다.'));
  }
});

/** API 키 존재 여부와 무관하게 서버 기동 가능하도록 요청 시 초기화 */
function getOpenAI() {
  if (!process.env.OPENAI_API_KEY) {
    throw new Error('OPENAI_API_KEY가 설정되지 않았습니다. backend/.env 파일에 키를 입력해주세요.');
  }
  return new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
}

app.post('/api/analyze', upload.single('image'), async (req, res) => {
  try {
    const { subject, problemCount = 5 } = req.body;

    if (!req.file) {
      return res.status(400).json({ success: false, error: '이미지를 업로드해주세요.' });
    }

    const base64Image = req.file.buffer.toString('base64');
    const mimeType = req.file.mimetype;

    const prompt = `당신은 중학교 ${subject} 전문 교사입니다.
업로드된 문제 사진을 분석하고 아래 JSON 형식으로만 응답해주세요.

{
  "topic": "문제의 핵심 주제",
  "originalAnalysis": "업로드된 문제 내용 요약 및 분석 (2-3문장)",
  "concepts": ["핵심 개념 1", "핵심 개념 2", "핵심 개념 3"],
  "conceptSummary": "이 단원의 중점 개념 요약 (4-6문장으로 상세히)",
  "similarProblems": [
    {
      "number": 1,
      "type": "객관식",
      "question": "문제 내용",
      "options": ["① 선택지1", "② 선택지2", "③ 선택지3", "④ 선택지4", "⑤ 선택지5"],
      "answer": "정답 번호 및 내용",
      "explanation": "해설 (2-3문장)"
    }
  ],
  "fillInTheBlanks": [
    {
      "number": 1,
      "question": "빈칸이 포함된 문장 (빈칸은 ___로 표시)",
      "answer": "정답"
    }
  ]
}

규칙:
- similarProblems는 정확히 ${problemCount}개 생성 (업로드된 문제와 동일한 유형과 난이도)
- fillInTheBlanks는 정확히 10개 생성 (핵심 개념 관련 빈칸 채우기)
- 모든 내용은 한국어로 작성
- 중학교 수준에 맞게 작성`;

    const openai = getOpenAI();
    const response = await openai.chat.completions.create({
      model: 'gpt-4o',
      messages: [
        {
          role: 'user',
          content: [
            { type: 'image_url', image_url: { url: `data:${mimeType};base64,${base64Image}` } },
            { type: 'text', text: prompt }
          ]
        }
      ],
      response_format: { type: 'json_object' },
      max_tokens: 4000
    });

    const result = JSON.parse(response.choices[0].message.content);
    res.json({ success: true, data: result });

  } catch (error) {
    console.error('분석 오류:', error.message);
    res.status(500).json({
      success: false,
      error: error.message || '문제 분석 중 오류가 발생했습니다.'
    });
  }
});

app.listen(PORT, () => {
  console.log(`🍀 유빈이의 오답노트 서버 실행 중 → http://localhost:${PORT}`);
});
