import React, { useState, useEffect, useRef, useCallback } from 'react';
import { appendExtraLessons } from './extraLessons';
import {
  BookOpen,
  Volume2,
  CheckCircle2,
  Circle,
  ChevronLeft,
  ChevronRight,
  Play,
  Square,
  Sparkles,
  GraduationCap,
  MessageSquare,
  Mic2,
  Layers,
  Eye,
  EyeOff,
  Award,
  Flame,
  Info,
  X,
  Menu,
  Gamepad2,
  Heart,
  Star,
  RotateCcw,
  Trophy,
  ArrowRight,
  RefreshCw
} from 'lucide-react';

// ==========================================
// LINH VẬT GẤU TRÚC "BÁNH BAO" & AVATAR SVG
// ==========================================
const PandaMascot = ({ mood = 'happy', className = 'w-24 h-24' }) => {
  return (
    <svg
      viewBox="0 0 120 120"
      className={`${className} transition-transform duration-300 ${
        mood === 'cheer' ? 'animate-bounce' : ''
      }`}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Tai gấu trúc */}
      <circle cx="30" cy="30" r="14" fill="#4A4453" />
      <circle cx="90" cy="30" r="14" fill="#4A4453" />
      <circle cx="30" cy="30" r="7" fill="#FFB5A7" />
      <circle cx="90" cy="30" r="7" fill="#FFB5A7" />

      {/* Khuôn mặt tròn bánh bao */}
      <ellipse cx="60" cy="65" rx="42" ry="38" fill="#FFFFFF" stroke="#4A4453" strokeWidth="3.5" />

      {/* Má hồng pastel */}
      <ellipse cx="32" cy="72" rx="8" ry="5" fill="#FFB5A7" opacity="0.7" />
      <ellipse cx="88" cy="72" rx="8" ry="5" fill="#FFB5A7" opacity="0.7" />

      {/* Đốm mắt đen */}
      <ellipse cx="42" cy="58" rx="11" ry="9" transform="rotate(-15 42 58)" fill="#4A4453" />
      <ellipse cx="78" cy="58" rx="11" ry="9" transform="rotate(15 78 58)" fill="#4A4453" />

      {/* Biểu cảm mắt */}
      {mood === 'cheer' ? (
        <>
          <path d="M36 58 Q42 51 48 58" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" fill="none" />
          <path d="M72 58 Q78 51 84 58" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" fill="none" />
        </>
      ) : mood === 'sad' ? (
        <>
          <path d="M37 56 L46 61" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M46 56 L37 61" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M74 56 L83 61" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M83 56 L74 61" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M98 42 Q103 50 98 55 Q93 50 98 42 Z" fill="#A8E6CF" stroke="#4DB6AC" strokeWidth="1.5" />
        </>
      ) : mood === 'thinking' ? (
        <>
          <circle cx="43" cy="56" r="3.5" fill="#FFFFFF" />
          <circle cx="79" cy="56" r="3.5" fill="#FFFFFF" />
          <circle cx="44" cy="55" r="1.5" fill="#FFE8A3" />
        </>
      ) : (
        <>
          <circle cx="42" cy="57" r="4" fill="#FFFFFF" />
          <circle cx="78" cy="57" r="4" fill="#FFFFFF" />
          <circle cx="44" cy="55.5" r="1.5" fill="#4A4453" />
          <circle cx="80" cy="55.5" r="1.5" fill="#4A4453" />
        </>
      )}

      {/* Mũi nhỏ */}
      <ellipse cx="60" cy="68" rx="4.5" ry="3" fill="#4A4453" />

      {/* Miệng theo biểu cảm */}
      {mood === 'cheer' ? (
        <path d="M51 74 Q60 88 69 74 Z" fill="#F48C8C" stroke="#4A4453" strokeWidth="2" />
      ) : mood === 'sad' ? (
        <path d="M52 80 Q60 73 68 80" stroke="#4A4453" strokeWidth="2.5" strokeLinecap="round" fill="none" />
      ) : mood === 'thinking' ? (
        <circle cx="60" cy="77" r="3" fill="#F48C8C" />
      ) : (
        <path d="M52 74 Q56 79 60 74 Q64 79 68 74" stroke="#4A4453" strokeWidth="2.5" strokeLinecap="round" fill="none" />
      )}

      {/* Nơ / Khăn cổ pastel */}
      <path d="M46 101 L60 95 L74 101 L60 107 Z" fill="#A8E6CF" stroke="#4DB6AC" strokeWidth="1.5" />
      <circle cx="60" cy="101" r="4" fill="#FFE8A3" stroke="#F59E0B" strokeWidth="1" />
    </svg>
  );
};

const CharacterAvatar = ({ role = 'Minh' }) => {
  const lower = role.toLowerCase();
  if (lower.includes('thầy') || lower.includes('giáo')) {
    return (
      <div className="w-11 h-11 rounded-2xl bg-[#D7BCE8] border-2 border-[#9575CD]/40 flex items-center justify-center shadow-sm shrink-0">
        <svg viewBox="0 0 48 48" className="w-9 h-9">
          <circle cx="24" cy="24" r="16" fill="#FFE8D6" />
          <path d="M8 21 C10 8, 38 8, 40 21 C34 15, 14 15, 8 21 Z" fill="#4A4453" />
          <circle cx="17.5" cy="24" r="4.5" fill="#FFF" stroke="#4A4453" strokeWidth="1.8" />
          <circle cx="30.5" cy="24" r="4.5" fill="#FFF" stroke="#4A4453" strokeWidth="1.8" />
          <line x1="22" y1="24" x2="26" y2="24" stroke="#4A4453" strokeWidth="1.8" />
          <circle cx="17.5" cy="24" r="1.5" fill="#4A4453" />
          <circle cx="30.5" cy="24" r="1.5" fill="#4A4453" />
          <path d="M20 32 Q24 35 28 32" stroke="#4A4453" strokeWidth="1.8" strokeLinecap="round" fill="none" />
        </svg>
      </div>
    );
  }
  if (lower.includes('lan') || lower.includes('mai') || lower.includes('nguyệt') || lower.includes('hoa') || lower.includes('an')) {
    return (
      <div className="w-11 h-11 rounded-2xl bg-[#FFB5A7]/50 border-2 border-[#F48C8C]/50 flex items-center justify-center shadow-sm shrink-0">
        <svg viewBox="0 0 48 48" className="w-9 h-9">
          <circle cx="11" cy="18" r="5" fill="#5C4D4D" />
          <circle cx="37" cy="18" r="5" fill="#5C4D4D" />
          <circle cx="24" cy="24" r="15" fill="#FFE8D6" />
          <path d="M9 22 C11 10, 37 10, 39 22 C33 17, 15 17, 9 22 Z" fill="#5C4D4D" />
          <circle cx="18" cy="25" r="2" fill="#4A4453" />
          <circle cx="30" cy="25" r="2" fill="#4A4453" />
          <ellipse cx="14" cy="29" rx="3" ry="1.8" fill="#F48C8C" opacity="0.6" />
          <ellipse cx="34" cy="29" rx="3" ry="1.8" fill="#F48C8C" opacity="0.6" />
          <path d="M21 31 Q24 34 27 31" stroke="#4A4453" strokeWidth="1.8" strokeLinecap="round" fill="none" />
        </svg>
      </div>
    );
  }
  return (
    <div className="w-11 h-11 rounded-2xl bg-[#A8E6CF]/60 border-2 border-[#4DB6AC]/40 flex items-center justify-center shadow-sm shrink-0">
      <svg viewBox="0 0 48 48" className="w-9 h-9">
        <circle cx="24" cy="24" r="15" fill="#FFE8D6" />
        <path d="M9 21 C12 9, 36 9, 39 21 C32 16, 16 16, 9 21 Z" fill="#4A4453" />
        <circle cx="18" cy="25" r="2" fill="#4A4453" />
        <circle cx="30" cy="25" r="2" fill="#4A4453" />
        <ellipse cx="14" cy="29" rx="2.8" ry="1.6" fill="#FFB5A7" opacity="0.7" />
        <ellipse cx="34" cy="29" rx="2.8" ry="1.6" fill="#FFB5A7" opacity="0.7" />
        <path d="M20 31 Q24 35 28 31" stroke="#4A4453" strokeWidth="1.8" strokeLinecap="round" fill="none" />
      </svg>
    </div>
  );
};

// ==========================================
// DỮ LIỆU GIÁO TRÌNH CHUẨN HSK (HSK 1 & 2)
// ==========================================
const HSK_DATA = [
  {
    level: 'HSK 1',
    title: 'HSK 1 - Sơ cấp',
    description: '150 từ vựng cơ bản, giao tiếp chào hỏi hàng ngày.',
    lessons: [
      {
        id: 'hsk1-l1',
        number: 1,
        title: '你好',
        pinyin: 'Nǐ hǎo',
        meaning: 'Xin chào',
        description: 'Học cách chào hỏi cơ bản, bày tỏ sự lịch sự và tạm biệt.',
        vocab: [
          { id: 'v1-1', hanzi: '你', pinyin: 'nǐ', pos: 'Đại từ', meaning: 'bạn, anh, chị, em' },
          { id: 'v1-2', hanzi: '好', pinyin: 'hǎo', pos: 'Tính từ', meaning: 'tốt, khỏe, hay' },
          { id: 'v1-3', hanzi: '您', pinyin: 'nín', pos: 'Đại từ', meaning: 'ông, bà, ngài (kính ngữ)' },
          { id: 'v1-4', hanzi: '你们', pinyin: 'nǐmen', pos: 'Đại từ', meaning: 'các bạn' },
          { id: 'v1-5', hanzi: '对不起', pinyin: 'duìbuqǐ', pos: 'Động từ', meaning: 'xin lỗi' },
          { id: 'v1-6', hanzi: '没关系', pinyin: 'méi guānxi', pos: 'Cụm từ', meaning: 'không có gì, không sao đâu' },
          { id: 'v1-7', hanzi: '老师', pinyin: 'lǎoshī', pos: 'Danh từ', meaning: 'giáo viên, thầy/cô giáo' },
          { id: 'v1-8', hanzi: '再见', pinyin: 'zàijiàn', pos: 'Động từ', meaning: 'tạm biệt' }
        ],
        grammar: [
          {
            title: '1. Đại từ nhân xưng "你" và kính ngữ "您"',
            formula: '你 (nǐ) = Bạn (ngang hàng/nhỏ hơn)  |  您 (nín) = Ngài/Ông/Bà (lịch sự)',
            explanation: 'Trong tiếng Trung, khi chào hỏi người lớn tuổi, thầy cô hoặc cấp trên, ta dùng "您" (nín) thay cho "你" (nǐ) để thể hiện sự tôn trọng. Khi thêm "们" (men) vào sau "你", ta được dạng số nhiều "你们" (các bạn).',
            examples: [
              { hanzi: '你好！', pinyin: 'Nǐ hǎo!', meaning: 'Xin chào (bạn)!' },
              { hanzi: '您好！', pinyin: 'Nín hǎo!', meaning: 'Chào ngài / Chào thầy cô!' },
              { hanzi: '你们好！', pinyin: 'Nǐmen hǎo!', meaning: 'Chào các bạn!' }
            ]
          },
          {
            title: '2. Biến điệu của hai thanh 3 đi liền nhau',
            formula: 'Thanh 3 + Thanh 3  →  Thanh 2 + Thanh 3',
            explanation: 'Khi hai âm tiết mang thanh 3 đứng cạnh nhau, âm tiết thứ nhất sẽ được đọc thành thanh 2 (lên giọng), nhưng khi viết Pinyin vẫn giữ nguyên dấu thanh 3.',
            examples: [
              { hanzi: '你好', pinyin: 'nǐ hǎo (đọc là: ní hǎo)', meaning: 'Xin chào' },
              { hanzi: '很好', pinyin: 'hěn hǎo (đọc là: hén hǎo)', meaning: 'Rất tốt / Rất khỏe' }
            ]
          }
        ],
        dialogues: [
          {
            title: 'Tình huống 1: Chào hỏi bạn bè',
            lines: [
              { speaker: 'A', role: 'Tiểu Minh', hanzi: '你好！', pinyin: 'Nǐ hǎo!', meaning: 'Xin chào!' },
              { speaker: 'B', role: 'Tiểu Lan', hanzi: '你好！', pinyin: 'Nǐ hǎo!', meaning: 'Xin chào!' }
            ]
          },
          {
            title: 'Tình huống 2: Chào thầy giáo',
            lines: [
              { speaker: 'A', role: 'Tiểu Minh', hanzi: '老师，您好！', pinyin: 'Lǎoshī, nín hǎo!', meaning: 'Thưa thầy, em chào thầy ạ!' },
              { speaker: 'B', role: 'Thầy Vương', hanzi: '你们好！', pinyin: 'Nǐmen hǎo!', meaning: 'Chào các em!' }
            ]
          },
          {
            title: 'Tình huống 3: Xin lỗi và đáp lại',
            lines: [
              { speaker: 'A', role: 'Tiểu Minh', hanzi: '对不起！', pinyin: 'Duìbuqǐ!', meaning: 'Xin lỗi bạn nhé!' },
              { speaker: 'B', role: 'Tiểu An', hanzi: '没关系！', pinyin: 'Méi guānxi!', meaning: 'Không sao đâu!' }
            ]
          }
        ],
        cultureReading: {
          titleZh: '中国人怎么打招呼？',
          titleVi: 'Người Trung Quốc chào hỏi như thế nào?',
          mascotTip: 'Mẹo văn hóa từ Bánh Bao: Chữ 您 (nín) có bộ 心 (tâm/trái tim) ở dưới chữ 你 (nǐ) — ý chỉ mình đang đặt người đối diện ở trong tim để bày tỏ sự kính trọng đó!',
          sentences: [
            {
              hanzi: '在中国，我们每天都说“你好”。',
              hanziPause: '在中国 / 我们每天 / 都说“你好”。',
              pinyin: 'Zài Zhōngguó, wǒmen měitiān dōu shuō “nǐ hǎo”.',
              meaning: 'Ở Trung Quốc, mỗi ngày chúng tôi đều nói "Xin chào" (nǐ hǎo).',
              highlights: ['你好']
            },
            {
              hanzi: '见朋友的时候，我们说“你好”。',
              hanziPause: '见朋友的时候 / 我们说 / “你好”。',
              pinyin: 'Jiàn péngyou de shíhou, wǒmen shuō “nǐ hǎo”.',
              meaning: 'Khi gặp bạn bè, chúng tôi nói "nǐ hǎo".',
              highlights: ['你好']
            },
            {
              hanzi: '见老师和长辈的时候，我们说“您好”。',
              hanziPause: '见老师 / 和长辈的时候 / 我们说 / “您好”。',
              pinyin: 'Jiàn lǎoshī hé zhǎngbèi de shíhou, wǒmen shuō “nín hǎo”.',
              meaning: 'Khi gặp thầy cô và người lớn tuổi, chúng tôi nói "nín hǎo" (Chào ngài/thầy cô ạ).',
              highlights: ['老师', '您']
            },
            {
              hanzi: '如果做错了事，我们会说“对不起”。',
              hanziPause: '如果做错了事 / 我们会说 / “对不起”。',
              pinyin: 'Rúguǒ zuò cuò le shì, wǒmen huì shuō “duìbuqǐ”.',
              meaning: 'Nếu làm sai điều gì, chúng tôi sẽ nói "duìbuqǐ" (Xin lỗi).',
              highlights: ['对不起']
            },
            {
              hanzi: '别人会笑着说：“没关系！”',
              hanziPause: '别人会笑着说 / “没关系！”',
              pinyin: 'Biérén huì xiào zhe shuō: “Méi guānxi!”',
              meaning: 'Người kia sẽ mỉm cười nói: "Méi guānxi!" (Không sao đâu!).',
              highlights: ['没关系']
            }
          ],
          questions: [
            {
              id: 'cr1-q1',
              question: 'Khi gặp thầy cô giáo hoặc người lớn tuổi ở Trung Quốc, nên dùng câu nào cho lịch sự?',
              options: ['你好！', '您好！', '对不起！', '再见！'],
              correctIndex: 1,
              explanation: 'Dùng kính ngữ "您" (nín) trong "您好" thể hiện sự tôn trọng với thầy cô và người lớn tuổi.'
            },
            {
              id: 'cr1-q2',
              question: 'Trong chữ 您 (nín) có bộ chữ nào mang ý nghĩa "đặt người đối diện trong tim"?',
              options: ['Bộ 口 (miệng)', 'Bộ 人 (người)', 'Bộ 心 (trái tim)', 'Bộ 女 (nữ)'],
              correctIndex: 2,
              explanation: 'Chữ 您 gồm chữ 你 ở trên và bộ 心 (tâm - trái tim) ở dưới.'
            },
            {
              id: 'cr1-q3',
              question: 'Khi ai đó lỡ làm sai và nói "对不起", câu đáp lại lịch sự và thân thiện là gì?',
              options: ['没关系！', '老师好！', '你们好！', '谢谢！'],
              correctIndex: 0,
              explanation: 'Đáp lại "对不起" (xin lỗi) bằng "没关系" (không sao đâu) là cách giao tiếp tự nhiên nhất.'
            }
          ]
        },
        contextGames: [
          {
            id: 'g1-1',
            type: 'choice',
            scenario: 'Bạn gặp thầy giáo Vương ở hành lang lớp học vào buổi sáng. Bạn nên chào thế nào cho lịch sự?',
            audioText: '老师，您好！',
            options: [
              { hanzi: '老师，你好！', pinyin: 'Lǎoshī, nǐ hǎo!', meaning: 'Chào bạn giáo viên (ít trang trọng)' },
              { hanzi: '老师，您好！', pinyin: 'Lǎoshī, nín hǎo!', meaning: 'Thưa thầy, em chào thầy ạ!' },
              { hanzi: '没关系！', pinyin: 'Méi guānxi!', meaning: 'Không sao đâu!' },
              { hanzi: '对不起！', pinyin: 'Duìbuqǐ!', meaning: 'Xin lỗi!' }
            ],
            correctIndex: 1,
            explanation: 'Khi chào hỏi người lớn tuổi hoặc thầy cô, dùng kính ngữ "您" (nín) sẽ lịch sự và tôn trọng hơn "你" (nǐ).'
          },
          {
            id: 'g1-2',
            type: 'choice',
            scenario: 'Bạn vô tình làm rơi sách của Tiểu Lan và nói "对不起！". Tiểu Lan sẽ đáp lại sao?',
            audioText: '对不起！',
            options: [
              { hanzi: '你好！', pinyin: 'Nǐ hǎo!', meaning: 'Xin chào!' },
              { hanzi: '没关系！', pinyin: 'Méi guānxi!', meaning: 'Không sao đâu!' },
              { hanzi: '老师好！', pinyin: 'Lǎoshī hǎo!', meaning: 'Chào thầy cô!' },
              { hanzi: '你们好！', pinyin: 'Nǐmen hǎo!', meaning: 'Chào các bạn!' }
            ],
            correctIndex: 1,
            explanation: 'Để đáp lại lời xin lỗi "对不起" (duìbuqǐ), ta luôn dùng "没关系" (méi guānxi) có nghĩa là "không sao đâu".'
          },
          {
            id: 'g1-3',
            type: 'arrange',
            scenario: 'Sắp xếp các từ sau thành câu: "Thưa thầy, em chào thầy!"',
            audioText: '老师，您好！',
            words: ['好！', '您', '老师，'],
            correctOrder: ['老师，', '您', '好！'],
            pinyinHint: 'Lǎoshī, nín hǎo!',
            explanation: 'Cấu trúc chào hỏi: [Danh từ xưng hô] + [Đại từ] + 好！'
          }
        ]
      },
      {
        id: 'hsk1-l2',
        number: 2,
        title: '谢谢你',
        pinyin: 'Xièxie nǐ',
        meaning: 'Cảm ơn bạn',
        description: 'Học cách nói lời cảm ơn, đáp lại lời cảm ơn và tạm biệt lịch sự.',
        vocab: [
          { id: 'v2-1', hanzi: '谢谢', pinyin: 'xièxie', pos: 'Động từ', meaning: 'cảm ơn' },
          { id: 'v2-2', hanzi: '不', pinyin: 'bù', pos: 'Phó từ', meaning: 'không' },
          { id: 'v2-3', hanzi: '不客气', pinyin: 'bú kèqi', pos: 'Cụm từ', meaning: 'đừng khách sáo, không có gì' },
          { id: 'v2-4', hanzi: '客气', pinyin: 'kèqi', pos: 'Tính từ', meaning: 'khách sáo, lịch sự' },
          { id: 'v2-5', hanzi: '再见', pinyin: 'zàijiàn', pos: 'Động từ', meaning: 'tạm biệt' },
          { id: 'v2-6', hanzi: '不谢', pinyin: 'bú xiè', pos: 'Cụm từ', meaning: 'không có gì (đáp lại cảm ơn)' }
        ],
        grammar: [
          {
            title: '1. Biến điệu của chữ "不" (bù)',
            formula: '不 (bù) + Thanh 4  →  đọc là "bú" (Thanh 2)',
            explanation: 'Chữ "不" vốn mang thanh 4 (bù). Khi đứng trước một âm tiết mang thanh 4 khác, nó sẽ biến âm thành thanh 2 (bú) để dễ phát âm hơn.',
            examples: [
              { hanzi: '不客气', pinyin: 'bú kèqi', meaning: 'Đừng khách sáo' },
              { hanzi: '不是', pinyin: 'bú shì', meaning: 'Không phải' },
              { hanzi: '不去', pinyin: 'bú qù', meaning: 'Không đi' }
            ]
          },
          {
            title: '2. Thanh nhẹ (Neutral Tone)',
            formula: 'Từ láy / trợ từ thường đọc nhẹ, ngắn và không mang dấu',
            explanation: 'Trong từ "谢谢" (xièxie) và "客气" (kèqi), âm tiết thứ hai không mang dấu thanh điệu, được đọc nhẹ và ngắn hơn âm tiết thứ nhất.',
            examples: [
              { hanzi: '谢谢你。', pinyin: 'Xièxie nǐ.', meaning: 'Cảm ơn bạn.' },
              { hanzi: '不客气。', pinyin: 'Bú kèqi.', meaning: 'Không có gì.' }
            ]
          }
        ],
        dialogues: [
          {
            title: 'Tình huống 1: Cảm ơn và đáp lại',
            lines: [
              { speaker: 'A', role: 'Tiểu Mai', hanzi: '谢谢你！', pinyin: 'Xièxie nǐ!', meaning: 'Cảm ơn bạn!' },
              { speaker: 'B', role: 'Tiểu Minh', hanzi: '不客气！', pinyin: 'Bú kèqi!', meaning: 'Đừng khách sáo!' }
            ]
          },
          {
            title: 'Tình huống 2: Chào tạm biệt',
            lines: [
              { speaker: 'A', role: 'Tiểu Minh', hanzi: '老师，谢谢您！再见！', pinyin: 'Lǎoshī, xièxie nín! Zàijiàn!', meaning: 'Em cảm ơn thầy ạ! Chào thầy ạ!' },
              { speaker: 'B', role: 'Thầy Vương', hanzi: '不客气，再见！', pinyin: 'Bú kèqi, zàijiàn!', meaning: 'Không có gì, tạm biệt em!' }
            ]
          }
        ],
        cultureReading: {
          titleZh: '谢谢你，不客气',
          titleVi: 'Cảm ơn bạn, đừng khách sáo nhé',
          mascotTip: 'Mẹo văn hóa từ Bánh Bao: Người Trung Quốc rất đề cao sự khiêm tốn. Khi được cảm ơn hay khen ngợi, họ thường đáp "不客气" (đừng khách sáo) hoặc "不谢" (không có gì) thay vì chỉ im lặng!',
          sentences: [
            {
              hanzi: '在中国，礼貌非常重要。',
              hanziPause: '在中国 / 礼貌 / 非常重要。',
              pinyin: 'Zài Zhōngguó, lǐmào fēicháng zhòngyào.',
              meaning: 'Ở Trung Quốc, sự lịch sự vô cùng quan trọng.',
              highlights: []
            },
            {
              hanzi: '别人帮了你，你要说“谢谢”。',
              hanziPause: '别人帮了你 / 你要说 / “谢谢”。',
              pinyin: 'Biérén bāng le nǐ, nǐ yào shuō “xièxie”.',
              meaning: 'Khi người khác giúp bạn, bạn cần nói "谢谢" (cảm ơn).',
              highlights: ['谢谢']
            },
            {
              hanzi: '别人会说“不客气”或者“不谢”。',
              hanziPause: '别人会说 / “不客气” / 或者“不谢”。',
              pinyin: 'Biérén huì shuō “bú kèqi” huòzhě “bú xiè”.',
              meaning: 'Người kia sẽ đáp "不客气" (đừng khách sáo) hoặc "不谢" (không có gì).',
              highlights: ['不客气', '不谢']
            },
            {
              hanzi: '这表示他们很谦虚，也很友好。',
              hanziPause: '这表示 / 他们很谦虚 / 也很友好。',
              pinyin: 'Zhè biǎoshì tāmen hěn qiānxū, yě hěn yǒuhǎo.',
              meaning: 'Điều này cho thấy họ rất khiêm tốn và thân thiện.',
              highlights: []
            },
            {
              hanzi: '离开的时候，大家会说“再见”！',
              hanziPause: '离开的时候 / 大家会说 / “再见”！',
              pinyin: 'Líkāi de shíhou, dàjiā huì shuō “zàijiàn”!',
              meaning: 'Khi rời đi, mọi người sẽ nói "再见" (tạm biệt)!',
              highlights: ['再见']
            }
          ],
          questions: [
            {
              id: 'cr2-q1',
              question: 'Khi có người nói "谢谢" với bạn, câu nào sau đây KHÔNG phải là câu đáp lại phù hợp?',
              options: ['不客气！', '不谢！', '对不起！'],
              correctIndex: 2,
              explanation: '"对不起" nghĩa là xin lỗi, không dùng để đáp lại lời cảm ơn.'
            },
            {
              id: 'cr2-q2',
              question: 'Câu "不客气" thể hiện đức tính nào trong giao tiếp của người Trung Quốc?',
              options: ['Sự vội vàng', 'Sự khiêm tốn và thân thiện', 'Sự nghiêm khắc'],
              correctIndex: 1,
              explanation: 'Đáp lại "đừng khách sáo" (不客气) thể hiện thái độ khiêm tốn và nhiệt tình.'
            }
          ]
        },
        contextGames: [
          {
            id: 'g2-1',
            type: 'choice',
            scenario: 'Tiểu Mai nói "谢谢你！" sau khi bạn giúp bạn ấy nhặt bút. Bạn sẽ đáp lại thế nào?',
            audioText: '谢谢你！',
            options: [
              { hanzi: '没关系！', pinyin: 'Méi guānxi!', meaning: 'Không sao đâu (dùng cho xin lỗi)' },
              { hanzi: '不客气！', pinyin: 'Bú kèqi!', meaning: 'Đừng khách sáo / Không có gì!' },
              { hanzi: '对不起！', pinyin: 'Duìbuqǐ!', meaning: 'Xin lỗi!' },
              { hanzi: '你好！', pinyin: 'Nǐ hǎo!', meaning: 'Xin chào!' }
            ],
            correctIndex: 1,
            explanation: 'Khi ai đó cảm ơn mình ("谢谢"), ta đáp lại bằng "不客气" (bú kèqi) hoặc "不谢" (bú xiè).'
          },
          {
            id: 'g2-2',
            type: 'arrange',
            scenario: 'Sắp xếp thành câu hoàn chỉnh: "Đừng khách sáo, tạm biệt!"',
            audioText: '不客气，再见！',
            words: ['再见！', '不客气，'],
            correctOrder: ['不客气，', '再见！'],
            pinyinHint: 'Bú kèqi, zàijiàn!',
            explanation: '"不客气" đứng trước để đáp lại lời cảm ơn, sau đó là "再见" (tạm biệt).'
          }
        ]
      },
      {
        id: 'hsk1-l3',
        number: 3,
        title: '你叫什么名字',
        pinyin: 'Nǐ jiào shénme míngzi',
        meaning: 'Bạn tên là gì?',
        description: 'Học cách hỏi và giới thiệu tên, quốc tịch của bản thân.',
        vocab: [
          { id: 'v3-1', hanzi: '叫', pinyin: 'jiào', pos: 'Động từ', meaning: 'gọi là, tên là' },
          { id: 'v3-2', hanzi: '什么', pinyin: 'shénme', pos: 'Đại từ', meaning: 'cái gì' },
          { id: 'v3-3', hanzi: '名字', pinyin: 'míngzi', pos: 'Danh từ', meaning: 'tên' },
          { id: 'v3-4', hanzi: '我', pinyin: 'wǒ', pos: 'Đại từ', meaning: 'tôi, mình' },
          { id: 'v3-5', hanzi: '是', pinyin: 'shì', pos: 'Động từ', meaning: 'là' },
          { id: 'v3-6', hanzi: '老师', pinyin: 'lǎoshī', pos: 'Danh từ', meaning: 'giáo viên' },
          { id: 'v3-7', hanzi: '吗', pinyin: 'ma', pos: 'Trợ từ', meaning: 'không, à (đặt cuối câu hỏi)' },
          { id: 'v3-8', hanzi: '学生', pinyin: 'xuésheng', pos: 'Danh từ', meaning: 'học sinh, sinh viên' },
          { id: 'v3-9', hanzi: '人', pinyin: 'rén', pos: 'Danh từ', meaning: 'người' },
          { id: 'v3-10', hanzi: '越南', pinyin: 'Yuènán', pos: 'Danh từ riêng', meaning: 'Việt Nam' },
          { id: 'v3-11', hanzi: '中国', pinyin: 'Zhōngguó', pos: 'Danh từ riêng', meaning: 'Trung Quốc' }
        ],
        grammar: [
          {
            title: '1. Đại từ nghi vấn "什么" (shénme)',
            formula: 'Chủ ngữ + Động từ + 什么 + (Danh từ)?',
            explanation: '"什么" (cái gì) đóng vai trò tân ngữ trong câu hỏi. Trật tự từ trong câu hỏi tiếng Trung giống hệt câu trần thuật, chỉ cần thay thông tin cần hỏi bằng "什么".',
            examples: [
              { hanzi: '你叫什么名字？', pinyin: 'Nǐ jiào shénme míngzi?', meaning: 'Bạn tên là gì?' },
              { hanzi: '这是什么？', pinyin: 'Zhè shì shénme?', meaning: 'Đây là cái gì?' }
            ]
          },
          {
            title: '2. Câu chữ "是" (shì)',
            formula: 'A + 是 + B  (Khẳng định)  |  A + 不是 + B  (Phủ định)',
            explanation: 'Động từ "是" dùng để nối chủ ngữ với danh từ, mang nghĩa "là". Khi phủ định, thêm "不" (bú) trước "是".',
            examples: [
              { hanzi: '我是越南人。', pinyin: 'Wǒ shì Yuènán rén.', meaning: 'Tôi là người Việt Nam.' },
              { hanzi: '我不是老师，我是学生。', pinyin: 'Wǒ bú shì lǎoshī, wǒ shì xuésheng.', meaning: 'Tôi không phải giáo viên, tôi là học sinh.' }
            ]
          },
          {
            title: '3. Câu hỏi có không với trợ từ "吗" (ma)',
            formula: 'Câu trần thuật + 吗？',
            explanation: 'Chỉ cần thêm trợ từ nghi vấn "吗" vào cuối câu trần thuật, câu đó sẽ trở thành câu hỏi Có/Không (phải... không?).',
            examples: [
              { hanzi: '你是学生吗？', pinyin: 'Nǐ shì xuésheng ma?', meaning: 'Bạn là học sinh phải không?' },
              { hanzi: '他是中国人吗？', pinyin: 'Tā shì Zhōngguó rén ma?', meaning: 'Anh ấy là người Trung Quốc phải không?' }
            ]
          }
        ],
        dialogues: [
          {
            title: 'Tình huống 1: Hỏi tên trong lớp học',
            lines: [
              { speaker: 'A', role: 'Lý Nguyệt', hanzi: '你好！你叫什么名字？', pinyin: 'Nǐ hǎo! Nǐ jiào shénme míngzi?', meaning: 'Xin chào! Bạn tên là gì?' },
              { speaker: 'B', role: 'Tiểu Minh', hanzi: '我叫阿明。', pinyin: 'Wǒ jiào Ā Míng.', meaning: 'Mình tên là A Minh.' }
            ]
          },
          {
            title: 'Tình huống 2: Hỏi nghề nghiệp và quốc tịch',
            lines: [
              { speaker: 'A', role: 'Tiểu Minh', hanzi: '你是老师吗？', pinyin: 'Nǐ shì lǎoshī ma?', meaning: 'Bạn là giáo viên phải không?' },
              { speaker: 'B', role: 'Lý Nguyệt', hanzi: '我不是老师，我是学生。', pinyin: 'Wǒ bú shì lǎoshī, wǒ shì xuésheng.', meaning: 'Mình không phải giáo viên, mình là sinh viên.' },
              { speaker: 'A', role: 'Tiểu Minh', hanzi: '你是中国人吗？', pinyin: 'Nǐ shì Zhōngguó rén ma?', meaning: 'Bạn là người Trung Quốc phải không?' },
              { speaker: 'B', role: 'Lý Nguyệt', hanzi: '是，我是中国人。你是越南人吗？', pinyin: 'Shì, wǒ shì Zhōngguó rén. Nǐ shì Yuènán rén ma?', meaning: 'Đúng rồi, mình là người Trung Quốc. Bạn là người Việt Nam à?' },
              { speaker: 'A', role: 'Tiểu Minh', hanzi: '是，我是越南人。', pinyin: 'Shì, wǒ shì Yuènán rén.', meaning: 'Đúng vậy, mình là người Việt Nam.' }
            ]
          }
        ],
        cultureReading: {
          titleZh: '中国人的名字',
          titleVi: 'Tên gọi của người Trung Quốc',
          mascotTip: 'Mẹo văn hóa từ Bánh Bao: Giống với Việt Nam, người Trung Quốc luôn đặt Họ (姓) trước và Tên (名) sau. Ví dụ: 王明 (Vương Minh) thì 王 là họ, còn 明 là tên!',
          sentences: [
            {
              hanzi: '中国人的名字，姓在前面，名在后面。',
              hanziPause: '中国人的名字 / 姓在前面 / 名在后面。',
              pinyin: 'Zhōngguó rén de míngzi, xìng zài qiánmiàn, míng zài hòumiàn.',
              meaning: 'Trong tên của người Trung Quốc, họ đứng trước, tên đứng sau.',
              highlights: ['中国', '人', '名字']
            },
            {
              hanzi: '比如“李月”，“李”是姓，“月”是名。',
              hanziPause: '比如“李月” / “李”是姓 / “月”是名。',
              pinyin: 'Bǐrú “Lǐ Yuè”, “Lǐ” shì xìng, “Yuè” shì míng.',
              meaning: 'Ví dụ như "Lý Nguyệt", "Lý" là họ, còn "Nguyệt" là tên.',
              highlights: ['是']
            },
            {
              hanzi: '认识新朋友时，我们可以问：“你叫什么名字？”',
              hanziPause: '认识新朋友时 / 我们可以问 / “你叫什么名字？”',
              pinyin: 'Rènshi xīn péngyou shí, wǒmen kěyǐ wèn: “Nǐ jiào shénme míngzi?”',
              meaning: 'Khi làm quen bạn mới, chúng ta có thể hỏi: "Bạn tên là gì?"',
              highlights: ['叫', '什么', '名字']
            },
            {
              hanzi: '也可以问：“你是哪国人？”',
              hanziPause: '也可以问 / “你是哪国人？”',
              pinyin: 'Yě kěyǐ wèn: “Nǐ shì nǎ guó rén?”',
              meaning: 'Cũng có thể hỏi: "Bạn là người nước nào?"',
              highlights: ['是', '人']
            },
            {
              hanzi: '我可以回答：“我是越南人，我是学生。”',
              hanziPause: '我可以回答 / “我是越南人 / 我是学生。”',
              pinyin: 'Wǒ kěyǐ huídá: “Wǒ shì Yuènán rén, wǒ shì xuésheng.”',
              meaning: 'Mình có thể trả lời: "Mình là người Việt Nam, mình là sinh viên."',
              highlights: ['我', '是', '越南', '人', '学生']
            }
          ],
          questions: [
            {
              id: 'cr3-q1',
              question: 'Trong tên tiếng Trung "李月" (Lý Nguyệt), phần nào là HỌ (姓)?',
              options: ['李 (Lý)', '月 (Nguyệt)', 'Cả hai đều là họ'],
              correctIndex: 0,
              explanation: 'Trong văn hóa Trung Quốc, họ luôn đứng trước tên, nên "李" là họ.'
            },
            {
              id: 'cr3-q2',
              question: 'Nếu muốn hỏi một người bạn mới "Bạn là người nước nào?", ta dùng câu nào?',
              options: ['你叫什么名字？', '你是哪国人？', '你是老师吗？'],
              correctIndex: 1,
              explanation: '"你是哪国人？" (Nǐ shì nǎ guó rén?) là câu hỏi quốc tịch thông dụng.'
            },
            {
              id: 'cr3-q3',
              question: 'Câu "我是越南人" có nghĩa là gì?',
              options: ['Tôi là người Trung Quốc', 'Tôi là sinh viên', 'Tôi là người Việt Nam'],
              correctIndex: 2,
              explanation: '越南 (Yuènán) là Việt Nam, 人 (rén) là người → Tôi là người Việt Nam.'
            }
          ]
        },
        contextGames: [
          {
            id: 'g3-1',
            type: 'fill',
            scenario: 'Điền từ còn thiếu vào chỗ trống: "你 ___ 什么名字？" (Bạn tên là gì?)',
            audioText: '你叫什么名字？',
            sentenceBefore: '你',
            sentenceAfter: '什么名字？',
            options: [
              { hanzi: '是', pinyin: 'shì', meaning: 'là' },
              { hanzi: '叫', pinyin: 'jiào', meaning: 'gọi là / tên là' },
              { hanzi: '吗', pinyin: 'ma', meaning: 'không (trợ từ)' },
              { hanzi: '人', pinyin: 'rén', meaning: 'người' }
            ],
            correctIndex: 1,
            explanation: 'Cấu trúc hỏi tên trong tiếng Trung là "你叫什么名字？" với động từ "叫" (jiào).'
          },
          {
            id: 'g3-2',
            type: 'choice',
            scenario: 'Người bạn mới hỏi bạn: "你是越南人吗？". Nếu đúng, bạn trả lời thế nào?',
            audioText: '你是越南人吗？',
            options: [
              { hanzi: '我叫阿明。', pinyin: 'Wǒ jiào Ā Míng.', meaning: 'Mình tên là A Minh.' },
              { hanzi: '是，我是越南人。', pinyin: 'Shì, wǒ shì Yuènán rén.', meaning: 'Đúng vậy, mình là người Việt Nam.' },
              { hanzi: '我不是老师。', pinyin: 'Wǒ bú shì lǎoshī.', meaning: 'Mình không phải giáo viên.' },
              { hanzi: '谢谢你！', pinyin: 'Xièxie nǐ!', meaning: 'Cảm ơn bạn!' }
            ],
            correctIndex: 1,
            explanation: 'Trả lời khẳng định cho câu hỏi "是...吗？" ta dùng "是，我是..." (Đúng vậy, tôi là...).'
          },
          {
            id: 'g3-3',
            type: 'arrange',
            scenario: 'Sắp xếp thành câu: "Tôi không phải là giáo viên."',
            audioText: '我不是老师。',
            words: ['老师。', '不是', '我'],
            correctOrder: ['我', '不是', '老师。'],
            pinyinHint: 'Wǒ bú shì lǎoshī.',
            explanation: 'Cấu trúc phủ định: Chủ ngữ (我) + 不是 + Danh từ (老师)。'
          }
        ]
      }
    ]
  },
  {
    level: 'HSK 2',
    title: 'HSK 2 - Sơ trung cấp',
    description: '300 từ vựng, mở rộng giao tiếp đời sống, thời gian, đi lại.',
    lessons: [
      {
        id: 'hsk2-l1',
        number: 1,
        title: '九月去北京旅游最好',
        pinyin: 'Jiǔ yuè qù Běijīng lǚyóu zuì hǎo',
        meaning: 'Tháng 9 đi Bắc Kinh du lịch là tốt nhất',
        description: 'Nội dung xem trước (Preview) cho cấp độ HSK 2.',
        vocab: [
          { id: 'v2l1-1', hanzi: '旅游', pinyin: 'lǚyóu', pos: 'Động từ', meaning: 'du lịch' },
          { id: 'v2l1-2', hanzi: '觉得', pinyin: 'juéde', pos: 'Động từ', meaning: 'cảm thấy, cho rằng' },
          { id: 'v2l1-3', hanzi: '最', pinyin: 'zuì', pos: 'Phó từ', meaning: 'nhất' },
          { id: 'v2l1-4', hanzi: '为什么', pinyin: 'wèishénme', pos: 'Đại từ', meaning: 'tại sao' }
        ],
        grammar: [
          {
            title: '1. Trợ động từ "要" (yào) diễn tả dự định',
            formula: 'Chủ ngữ + 要 + Động từ',
            explanation: 'Dùng để biểu thị mong muốn hoặc kế hoạch sắp thực hiện.',
            examples: [
              { hanzi: '我要去北京旅游。', pinyin: 'Wǒ yào qù Běijīng lǚyóu.', meaning: 'Tôi muốn đi Bắc Kinh du lịch.' }
            ]
          }
        ],
        dialogues: [
          {
            title: 'Tình huống: Kế hoạch du lịch',
            lines: [
              { speaker: 'A', role: 'Tiểu Hoa', hanzi: '我要去北京旅游，你觉得什么时候去最好？', pinyin: 'Wǒ yào qù Běijīng lǚyóu, nǐ juéde shénme shíhou qù zuì hǎo?', meaning: 'Mình muốn đi Bắc Kinh du lịch, bạn thấy khi nào đi là tốt nhất?' },
              { speaker: 'B', role: 'Tiểu Minh', hanzi: '九月去北京旅游最好。', pinyin: 'Jiǔ yuè qù Běijīng lǚyóu zuì hǎo.', meaning: 'Tháng 9 đi Bắc Kinh du lịch là tốt nhất.' }
            ]
          }
        ],
        contextGames: [
          {
            id: 'g2l1-1',
            type: 'choice',
            scenario: 'Bạn muốn rủ bạn đi Bắc Kinh du lịch vào tháng 9, câu nào tự nhiên nhất?',
            audioText: '九月去北京旅游最好。',
            options: [
              { hanzi: '九月去北京旅游最好。', pinyin: 'Jiǔ yuè qù Běijīng lǚyóu zuì hǎo.', meaning: 'Tháng 9 đi Bắc Kinh du lịch là tốt nhất.' },
              { hanzi: '我是越南人。', pinyin: 'Wǒ shì Yuènán rén.', meaning: 'Tôi là người Việt Nam.' }
            ],
            correctIndex: 0,
            explanation: 'Dùng cấu trúc [Thời gian] + 去 + [Địa điểm] + 旅游 + 最好 để gợi ý thời điểm du lịch lý tưởng.'
          }
        ]
      }
    ]
  }
];

// Bổ sung giáo trình HSK 1–3 và bài đọc văn hóa theo từng chủ đề.
appendExtraLessons(HSK_DATA);

// ==========================================
// DỮ LIỆU PHÁT ÂM (PINYIN LAB)
// ==========================================
const TONES_DATA = [
  {
    tone: 1,
    name: 'Thanh 1 (Âm bình)',
    mark: '¯',
    contour: '5 → 5 (Cao và ngang)',
    example: { pinyin: 'mā', hanzi: '妈', meaning: 'mẹ' },
    tip: 'Đọc cao, kéo dài và giữ đều giọng, không lên không xuống.',
    svgPath: 'M 15 20 L 105 20',
    color: '#9575CD'
  },
  {
    tone: 2,
    name: 'Thanh 2 (Dương bình)',
    mark: 'ˊ',
    contour: '3 → 5 (Đi lên)',
    example: { pinyin: 'má', hanzi: '麻', meaning: 'cây gai, tê' },
    tip: 'Đọc đi lên dứt khoát từ trung bình lên cao, gần giống dấu sắc tiếng Việt.',
    svgPath: 'M 15 55 Q 60 35 105 18',
    color: '#4DB6AC'
  },
  {
    tone: 3,
    name: 'Thanh 3 (Thượng thanh)',
    mark: 'ˇ',
    contour: '2 → 1 → 4 (Xuống rồi lên)',
    example: { pinyin: 'mǎ', hanzi: '马', meaning: 'con ngựa' },
    tip: 'Hạ giọng xuống thấp nhất rồi vòng lên, gần giống dấu hỏi kéo dài.',
    svgPath: 'M 15 48 Q 55 82 105 28',
    color: '#F59E0B'
  },
  {
    tone: 4,
    name: 'Thanh 4 (Khứ thanh)',
    mark: 'ˋ',
    contour: '5 → 1 (Đi xuống mạnh)',
    example: { pinyin: 'mà', hanzi: '骂', meaning: 'mắng' },
    tip: 'Đọc cao rồi hạ xuống thật nhanh và dứt khoát như đang ra lệnh.',
    svgPath: 'M 15 18 L 105 72',
    color: '#F48C8C'
  }
];

const INITIALS_DATA = [
  { group: 'Âm hai môi & răng môi', items: [
    { pinyin: 'b', sample: '玻 (bō)', tip: 'Đọc gần giống "p" tiếng Việt, không bật hơi' },
    { pinyin: 'p', sample: '坡 (pō)', tip: 'Đọc như "p" nhưng bật hơi mạnh' },
    { pinyin: 'm', sample: '摸 (mō)', tip: 'Đọc như "m" tiếng Việt' },
    { pinyin: 'f', sample: '佛 (fó)', tip: 'Đọc như "ph" tiếng Việt' }
  ]},
  { group: 'Âm đầu lưỡi', items: [
    { pinyin: 'd', sample: '得 (dé)', tip: 'Đọc như "t" tiếng Việt, không bật hơi' },
    { pinyin: 't', sample: '特 (tè)', tip: 'Đọc như "th" tiếng Việt, bật hơi' },
    { pinyin: 'n', sample: '讷 (nè)', tip: 'Đọc như "n" tiếng Việt' },
    { pinyin: 'l', sample: '勒 (lè)', tip: 'Đọc như "l" tiếng Việt' }
  ]},
  { group: 'Âm cuống lưỡi', items: [
    { pinyin: 'g', sample: '哥 (gē)', tip: 'Đọc như "c/k" tiếng Việt, không bật hơi' },
    { pinyin: 'k', sample: '科 (kē)', tip: 'Đọc như "kh" tiếng Việt, bật hơi mạnh' },
    { pinyin: 'h', sample: '喝 (hē)', tip: 'Đọc giữa âm "h" và "kh" nhẹ' }
  ]},
  { group: 'Âm mặt lưỡi', items: [
    { pinyin: 'j', sample: '基 (jī)', tip: 'Đọc giống "ch" tiếng Việt nhưng nhẹ, đầu lưỡi chạm răng dưới' },
    { pinyin: 'q', sample: '欺 (qī)', tip: 'Giống "ch" nhưng bật hơi mạnh' },
    { pinyin: 'x', sample: '希 (xī)', tip: 'Đọc giống "x" tiếng Việt, môi dẹt' }
  ]}
];

const FINALS_DATA = [
  { group: 'Vận mẫu đơn', items: [
    { pinyin: 'a', sample: '啊 (ā)', tip: 'Mở rộng miệng, đọc như "a"' },
    { pinyin: 'o', sample: '喔 (ō)', tip: 'Tròn môi, đọc giữa "ô" và "uô"' },
    { pinyin: 'e', sample: '鹅 (é)', tip: 'Đọc gần giống "ơ" pha "ưa"' },
    { pinyin: 'i', sample: '衣 (yī)', tip: 'Đọc như "i" tiếng Việt' },
    { pinyin: 'u', sample: '乌 (wū)', tip: 'Tròn môi, đọc như "u"' },
    { pinyin: 'ü', sample: '鱼 (yú)', tip: 'Khẩu hình chữ "u" nhưng phát âm chữ "i"' }
  ]},
  { group: 'Vận mẫu kép phổ biến', items: [
    { pinyin: 'ai', sample: '爱 (ài)', tip: 'Đọc như "ai"' },
    { pinyin: 'ei', sample: '诶 (ēi)', tip: 'Đọc như "ây"' },
    { pinyin: 'ao', sample: '奥 (ào)', tip: 'Đọc như "ao"' },
    { pinyin: 'ou', sample: '欧 (ōu)', tip: 'Đọc như "âu"' },
    { pinyin: 'an', sample: '安 (ān)', tip: 'Đọc như "an"' },
    { pinyin: 'ang', sample: '昂 (áng)', tip: 'Đọc như "ang" nhưng ngân rộng' }
  ]}
];

// ==========================================
// COMPONENT CHÍNH
// ==========================================
export default function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [selectedLevel, setSelectedLevel] = useState('HSK 1');
  const [selectedLessonId, setSelectedLessonId] = useState('hsk1-l1');
  const [lessonSubTab, setLessonSubTab] = useState('vocab');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const [audioSpeed, setAudioSpeed] = useState(1.0);
  const [isPlayingAll, setIsPlayingAll] = useState(false);
  const [toastMsg, setToastMsg] = useState(null);
  const playingAllRef = useRef(false);

  const [showPinyin, setShowPinyin] = useState(true);
  const [showTranslation, setShowTranslation] = useState(true);

  const [showReadingPinyin, setShowReadingPinyin] = useState(true);
  const [showReadingTranslation, setShowReadingTranslation] = useState(true);
  const [showPauseMarks, setShowPauseMarks] = useState(true);
  const [activeReadingWord, setActiveReadingWord] = useState(null);
  const [readingAnswers, setReadingAnswers] = useState({});
  const [isPlayingReadingAll, setIsPlayingReadingAll] = useState(false);

  const [vocabMode, setVocabMode] = useState('list');
  const [flashcardIndex, setFlashcardIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);

  const [gameIndex, setGameIndex] = useState(0);
  const [gameHearts, setGameHearts] = useState(3);
  const [gameXP, setGameXP] = useState(0);
  const [gameStreak, setGameStreak] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);
  const [arrangedWords, setArrangedWords] = useState([]);
  const [gameFeedback, setGameFeedback] = useState(null);
  const [gameFinished, setGameFinished] = useState(false);
  const [gameCorrectCount, setGameCorrectCount] = useState(0);
  const [mascotMood, setMascotMood] = useState('happy');

  const [masteredWords, setMasteredWords] = useState(() => {
    try {
      const saved = localStorage.getItem('hsk_mastered_words');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [completedLessons, setCompletedLessons] = useState(() => {
    try {
      const saved = localStorage.getItem('hsk_completed_lessons');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem('hsk_mastered_words', JSON.stringify(masteredWords));
    } catch {
      // Ignore storage errors
    }
  }, [masteredWords]);

  useEffect(() => {
    try {
      localStorage.setItem('hsk_completed_lessons', JSON.stringify(completedLessons));
    } catch {
      // Ignore storage errors
    }
  }, [completedLessons]);

  const showToast = useCallback((message, type = 'info') => {
    setToastMsg({ message, type });
    setTimeout(() => {
      setToastMsg((prev) => (prev?.message === message ? null : prev));
    }, 3000);
  }, []);

  const speakChinese = useCallback(
    (text, onEndCallback = null) => {
      if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
        showToast('Trình duyệt của bạn không hỗ trợ đọc giọng nói.', 'error');
        if (onEndCallback) onEndCallback();
        return;
      }
      try {
        window.speechSynthesis.cancel();
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.lang = 'zh-CN';
        utterance.rate = audioSpeed;
        utterance.onend = () => {
          if (onEndCallback) onEndCallback();
        };
        utterance.onerror = () => {
          if (onEndCallback) onEndCallback();
        };
        window.speechSynthesis.speak(utterance);
      } catch {
        showToast('Không thể phát âm thanh lúc này.', 'error');
        if (onEndCallback) onEndCallback();
      }
    },
    [audioSpeed, showToast]
  );

  const stopSpeaking = useCallback(() => {
    playingAllRef.current = false;
    setIsPlayingAll(false);
    setIsPlayingReadingAll(false);
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
  }, []);

  const currentLevelObj =
    HSK_DATA.find((l) => l.level === selectedLevel) || HSK_DATA[0];
  const allLessonsFlat = HSK_DATA.flatMap((l) => l.lessons);
  const currentLesson =
    allLessonsFlat.find((l) => l.id === selectedLessonId) || currentLevelObj.lessons[0];
  const lessonGames = currentLesson.contextGames || [];

  const totalHsk1Lessons = HSK_DATA[0].lessons.length;
  const completedHsk1Count = HSK_DATA[0].lessons.filter((l) =>
    completedLessons.includes(l.id)
  ).length;
  const totalVocabCount = allLessonsFlat.reduce(
    (sum, l) => sum + l.vocab.length,
    0
  );

  const toggleMasteredWord = (wordId) => {
    setMasteredWords((prev) =>
      prev.includes(wordId)
        ? prev.filter((id) => id !== wordId)
        : [...prev, wordId]
    );
  };

  const toggleCompletedLesson = (lessonId) => {
    setCompletedLessons((prev) => {
      const exists = prev.includes(lessonId);
      const next = exists
        ? prev.filter((id) => id !== lessonId)
        : [...prev, lessonId];
      if (!exists) {
        showToast('Chúc mừng bạn đã hoàn thành bài học! 🎉', 'success');
      }
      return next;
    });
  };

  const playDialogueAll = (lines) => {
    if (isPlayingAll) {
      stopSpeaking();
      return;
    }
    setIsPlayingAll(true);
    playingAllRef.current = true;
    let index = 0;

    const playNext = () => {
      if (!playingAllRef.current || index >= lines.length) {
        setIsPlayingAll(false);
        playingAllRef.current = false;
        return;
      }
      const line = lines[index];
      index += 1;
      speakChinese(line.hanzi, () => {
        if (playingAllRef.current) {
          setTimeout(playNext, 500);
        }
      });
    };

    playNext();
  };

  const playReadingAll = (sentences) => {
    if (isPlayingReadingAll) {
      stopSpeaking();
      return;
    }
    setIsPlayingReadingAll(true);
    playingAllRef.current = true;
    let index = 0;

    const playNext = () => {
      if (!playingAllRef.current || index >= sentences.length) {
        setIsPlayingReadingAll(false);
        playingAllRef.current = false;
        return;
      }
      const sentence = sentences[index];
      index += 1;
      speakChinese(sentence.hanzi, () => {
        if (playingAllRef.current) {
          setTimeout(playNext, 550);
        }
      });
    };

    playNext();
  };

  const renderHighlightedSentence = (text, highlights = [], vocabList = []) => {
    if (!highlights || highlights.length === 0) return text;
    const escaped = highlights.map((h) => h.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
    const regex = new RegExp(`(${escaped.join('|')})`, 'g');
    const parts = text.split(regex);
    return parts.map((part, i) => {
      if (highlights.includes(part)) {
        const vocabItem = vocabList.find((v) => v.hanzi === part);
        return (
          <button
            key={i}
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              if (vocabItem) {
                setActiveReadingWord(vocabItem);
              }
              speakChinese(part);
            }}
            className="inline-block px-1.5 mx-0.5 rounded-lg bg-[#FFE8A3]/70 text-[#4A4453] border-b-2 border-[#F59E0B] hover:bg-[#FFE8A3] transition font-bold cursor-pointer"
            title={vocabItem ? `${vocabItem.pinyin} — ${vocabItem.meaning}` : part}
          >
            {part}
          </button>
        );
      }
      return <span key={i}>{part}</span>;
    });
  };

  const resetGame = () => {
    setGameIndex(0);
    setGameHearts(3);
    setGameXP(0);
    setGameStreak(0);
    setSelectedOption(null);
    setArrangedWords([]);
    setGameFeedback(null);
    setGameFinished(false);
    setGameCorrectCount(0);
    setMascotMood('happy');
  };

  const openLesson = (lessonId, defaultSubTab = 'vocab') => {
    stopSpeaking();
    setSelectedLessonId(lessonId);
    setLessonSubTab(defaultSubTab);
    setVocabMode('list');
    setFlashcardIndex(0);
    setIsFlipped(false);
    setActiveReadingWord(null);
    setReadingAnswers({});
    resetGame();
    setActiveTab('lesson');
    setMobileMenuOpen(false);
  };

  const handleCheckAnswer = (question, idx = null) => {
    if (gameFeedback) return;

    let isCorrect = false;
    if (question.type === 'arrange') {
      isCorrect = JSON.stringify(arrangedWords) === JSON.stringify(question.correctOrder);
    } else {
      setSelectedOption(idx);
      isCorrect = idx === question.correctIndex;
    }

    if (isCorrect) {
      setGameXP((prev) => prev + 20 + gameStreak * 5);
      setGameStreak((prev) => prev + 1);
      setGameCorrectCount((prev) => prev + 1);
      setMascotMood('cheer');
      setGameFeedback({
        isCorrect: true,
        message: 'Xuất sắc! Bánh Bao khen bạn quá giỏi luôn! 🎉'
      });
      speakChinese(question.audioText);
    } else {
      setGameHearts((prev) => Math.max(0, prev - 1));
      setGameStreak(0);
      setMascotMood('sad');
      setGameFeedback({
        isCorrect: false,
        message: 'Suýt đúng rồi! Đừng buồn nhé, xem gợi ý bên dưới nha 💪'
      });
    }
  };

  const handleNextQuestion = () => {
    if (gameHearts === 0 || gameIndex + 1 >= lessonGames.length) {
      setGameFinished(true);
      setMascotMood(gameHearts > 0 ? 'cheer' : 'sad');
      return;
    }
    setGameIndex((prev) => prev + 1);
    setSelectedOption(null);
    setArrangedWords([]);
    setGameFeedback(null);
    setMascotMood('thinking');
  };

  const renderContextGame = () => {
    if (!lessonGames || lessonGames.length === 0) {
      return (
        <div className="bg-white rounded-3xl p-8 text-center border-2 border-[#FFB5A7]/30">
          <PandaMascot mood="thinking" className="w-24 h-24 mx-auto mb-3" />
          <p className="text-slate-600 font-medium">Bài học này đang được cập nhật mini-game nhé!</p>
        </div>
      );
    }

    if (gameFinished) {
      const stars =
        gameHearts === 3 ? 3 : gameHearts >= 1 && gameCorrectCount > 0 ? 2 : 1;
      const currIdx = allLessonsFlat.findIndex((l) => l.id === currentLesson.id);
      const nextLesson = allLessonsFlat[currIdx + 1];

      return (
        <div className="max-w-xl mx-auto bg-white rounded-3xl p-8 border-2 border-[#D7BCE8]/60 shadow-lg shadow-[#D7BCE8]/20 text-center space-y-5">
          <PandaMascot mood={gameHearts > 0 ? 'cheer' : 'sad'} className="w-32 h-32 mx-auto" />
          <div className="space-y-1">
            <h3 className="text-2xl font-bold text-[#4A4453]">
              {gameHearts > 0 ? 'Hoàn thành xuất sắc!' : 'Hết tim mất rồi!'}
            </h3>
            <p className="text-sm text-slate-500">
              {gameHearts > 0
                ? 'Bạn đã vượt qua thử thách luyện ngữ cảnh cùng Bánh Bao!'
                : 'Cố gắng thêm chút nữa nhé, thử chơi lại để đạt 3 sao nào!'}
            </p>
          </div>

          <div className="flex items-center justify-center gap-3 py-2">
            {[1, 2, 3].map((s) => (
              <Star
                key={s}
                className={`w-11 h-11 transition-all duration-500 ${
                  s <= stars
                    ? 'fill-[#FFE8A3] text-[#F59E0B] scale-110 drop-shadow-sm'
                    : 'text-slate-200 fill-slate-100'
                }`}
              />
            ))}
          </div>

          <div className="grid grid-cols-3 gap-3 bg-[#FFF8F6] p-4 rounded-2xl border border-[#FFB5A7]/30">
            <div>
              <div className="text-xs font-medium text-slate-500">Điểm XP</div>
              <div className="text-xl font-bold text-[#9575CD]">+{gameXP}</div>
            </div>
            <div>
              <div className="text-xs font-medium text-slate-500">Trả lời đúng</div>
              <div className="text-xl font-bold text-[#4DB6AC]">
                {gameCorrectCount}/{lessonGames.length}
              </div>
            </div>
            <div>
              <div className="text-xs font-medium text-slate-500">Tim còn lại</div>
              <div className="text-xl font-bold text-[#F48C8C]">{gameHearts}/3</div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 pt-2">
            <button
              onClick={resetGame}
              className="flex-1 flex items-center justify-center gap-2 py-3 px-5 rounded-2xl bg-[#FFF8F6] border-2 border-[#FFB5A7] text-[#F48C8C] font-bold hover:bg-[#FFB5A7]/20 transition"
            >
              <RotateCcw className="w-4 h-4" /> Chơi lại
            </button>
            {nextLesson && (
              <button
                onClick={() => openLesson(nextLesson.id, 'game')}
                className="flex-1 flex items-center justify-center gap-2 py-3 px-5 rounded-2xl bg-gradient-to-r from-[#4DB6AC] to-[#68C3B7] text-white font-bold shadow-md hover:opacity-95 transition"
              >
                Bài tiếp theo <ArrowRight className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      );
    }

    const q = lessonGames[gameIndex];
    const progressPercent = (gameIndex / lessonGames.length) * 100;

    return (
      <div className="max-w-2xl mx-auto space-y-5">
        <div className="bg-white rounded-3xl p-4 border-2 border-[#FFB5A7]/30 shadow-sm flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1 bg-[#FFF8F6] px-3 py-1.5 rounded-2xl border border-[#FFB5A7]/40">
              {[1, 2, 3].map((h) => (
                <Heart
                  key={h}
                  className={`w-5 h-5 transition-transform ${
                    h <= gameHearts
                      ? 'fill-[#F48C8C] text-[#F48C8C]'
                      : 'fill-slate-200 text-slate-200 scale-90'
                  }`}
                />
              ))}
            </div>
            <div className="flex items-center gap-1.5 bg-[#FFE8A3]/40 px-3 py-1.5 rounded-2xl border border-[#FFE8A3]">
              <Flame className="w-4 h-4 text-orange-500 fill-orange-400" />
              <span className="text-sm font-bold text-amber-800">{gameStreak}</span>
            </div>
            <div className="flex items-center gap-1.5 bg-[#D7BCE8]/30 px-3 py-1.5 rounded-2xl border border-[#D7BCE8]/60">
              <Trophy className="w-4 h-4 text-[#9575CD]" />
              <span className="text-sm font-bold text-[#6A4C93]">{gameXP} XP</span>
            </div>
          </div>

          <div className="text-xs font-bold text-slate-400">
            Câu {gameIndex + 1} / {lessonGames.length}
          </div>
        </div>

        <div className="w-full h-3 bg-white rounded-full overflow-hidden border border-[#FFB5A7]/30 p-0.5">
          <div
            className="h-full bg-gradient-to-r from-[#FFB5A7] via-[#FFE8A3] to-[#A8E6CF] rounded-full transition-all duration-500"
            style={{ width: `${Math.max(12, progressPercent)}%` }}
          />
        </div>

        <div className="bg-white rounded-3xl p-6 sm:p-8 border-2 border-[#D7BCE8]/40 shadow-md shadow-[#D7BCE8]/10 space-y-6">
          <div className="flex items-start gap-4">
            <div className="shrink-0">
              <PandaMascot mood={mascotMood} className="w-20 h-20 sm:w-24 sm:h-24" />
            </div>
            <div className="flex-1 bg-[#FDF6FA] rounded-3xl rounded-tl-none p-4 sm:p-5 border border-[#D7BCE8]/50 relative">
              <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#D7BCE8]/40 text-[#6A4C93] text-[11px] font-bold mb-2">
                <Gamepad2 className="w-3.5 h-3.5" />
                {q.type === 'choice'
                  ? 'Chọn câu đáp lại phù hợp'
                  : q.type === 'fill'
                  ? 'Điền từ vào chỗ trống'
                  : 'Sắp xếp thành câu đúng'}
              </div>
              <p className="text-sm sm:text-base font-semibold text-[#4A4453] leading-relaxed">
                {q.scenario}
              </p>
              <button
                onClick={() => speakChinese(q.audioText)}
                className="mt-3 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#A8E6CF]/40 text-[#2E7D6F] text-xs font-bold hover:bg-[#A8E6CF]/70 transition"
              >
                <Volume2 className="w-3.5 h-3.5" /> Nghe gợi ý tiếng Trung
              </button>
            </div>
          </div>

          {q.type === 'fill' && (
            <div className="bg-[#FFF8F6] rounded-2xl p-5 text-center border-2 border-dashed border-[#FFB5A7]">
              <span className="font-zh text-3xl font-bold text-[#4A4453]">
                {q.sentenceBefore}{' '}
                <span className="inline-block min-w-[70px] border-b-4 border-[#9575CD] text-[#9575CD] px-2">
                  {selectedOption !== null ? q.options[selectedOption].hanzi : '___'}
                </span>{' '}
                {q.sentenceAfter}
              </span>
            </div>
          )}

          {(q.type === 'choice' || q.type === 'fill') && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {q.options.map((opt, idx) => {
                const isSelected = selectedOption === idx;
                const isCorrectOpt = idx === q.correctIndex;
                let cardStyle = 'bg-white border-slate-200 hover:border-[#9575CD] hover:bg-[#FDF6FA]';
                if (gameFeedback) {
                  if (isCorrectOpt) {
                    cardStyle = 'bg-[#A8E6CF]/30 border-[#4DB6AC] ring-2 ring-[#4DB6AC]/30';
                  } else if (isSelected && !isCorrectOpt) {
                    cardStyle = 'bg-[#FFB5A7]/30 border-[#F48C8C] ring-2 ring-[#F48C8C]/30';
                  } else {
                    cardStyle = 'bg-slate-50 border-slate-100 opacity-60';
                  }
                }
                return (
                  <button
                    key={idx}
                    disabled={!!gameFeedback}
                    onClick={() => handleCheckAnswer(q, idx)}
                    className={`text-left p-4 rounded-2xl border-2 transition shadow-sm ${cardStyle}`}
                  >
                    <div className="font-zh text-xl font-bold text-[#4A4453]">
                      {opt.hanzi}
                    </div>
                    <div className="text-xs font-semibold text-[#4DB6AC] mt-0.5">
                      {opt.pinyin}
                    </div>
                    <div className="text-xs text-slate-500 mt-1">{opt.meaning}</div>
                  </button>
                );
              })}
            </div>
          )}

          {q.type === 'arrange' && (
            <div className="space-y-4">
              <div className="min-h-[72px] bg-[#FFF8F6] rounded-2xl p-4 border-2 border-dashed border-[#D7BCE8] flex flex-wrap items-center gap-2">
                {arrangedWords.length === 0 ? (
                  <span className="text-sm text-slate-400 italic">
                    Bấm các từ bên dưới để xếp thành câu đúng...
                  </span>
                ) : (
                  arrangedWords.map((word, idx) => (
                    <button
                      key={`${word}-${idx}`}
                      disabled={!!gameFeedback}
                      onClick={() =>
                        setArrangedWords((prev) => prev.filter((_, i) => i !== idx))
                      }
                      className="px-4 py-2 rounded-2xl bg-[#D7BCE8] text-[#4A4453] font-zh text-xl font-bold shadow-sm hover:opacity-80 transition"
                    >
                      {word}
                    </button>
                  ))
                )}
              </div>

              <div className="flex flex-wrap items-center justify-center gap-2.5">
                {q.words.map((word, idx) => {
                  const usedCount = arrangedWords.filter((w) => w === word).length;
                  const totalCount = q.words.filter((w) => w === word).length;
                  const isDisabled = usedCount >= totalCount || !!gameFeedback;
                  return (
                    <button
                      key={`${word}-${idx}`}
                      disabled={isDisabled}
                      onClick={() => setArrangedWords((prev) => [...prev, word])}
                      className={`px-5 py-2.5 rounded-2xl font-zh text-xl font-bold border-2 transition ${
                        isDisabled
                          ? 'bg-slate-100 text-slate-300 border-slate-100'
                          : 'bg-white text-[#4A4453] border-[#A8E6CF] hover:bg-[#A8E6CF]/30 shadow-sm'
                      }`}
                    >
                      {word}
                    </button>
                  );
                })}
              </div>

              {!gameFeedback && (
                <div className="flex justify-center gap-3 pt-2">
                  <button
                    onClick={() => setArrangedWords([])}
                    className="px-4 py-2.5 rounded-2xl bg-slate-100 text-slate-600 text-sm font-semibold hover:bg-slate-200 flex items-center gap-1.5"
                  >
                    <RefreshCw className="w-4 h-4" /> Xếp lại
                  </button>
                  <button
                    disabled={arrangedWords.length !== q.words.length}
                    onClick={() => handleCheckAnswer(q)}
                    className="px-6 py-2.5 rounded-2xl bg-gradient-to-r from-[#9575CD] to-[#B39DDB] text-white text-sm font-bold shadow-md disabled:opacity-40 hover:opacity-95 transition"
                  >
                    Kiểm tra đáp án
                  </button>
                </div>
              )}
            </div>
          )}

          {gameFeedback && (
            <div
              className={`rounded-2xl p-4 border-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
                gameFeedback.isCorrect
                  ? 'bg-[#A8E6CF]/25 border-[#4DB6AC] text-[#2E7D6F]'
                  : 'bg-[#FFB5A7]/25 border-[#F48C8C] text-[#B74E4E]'
              }`}
            >
              <div className="space-y-1">
                <div className="font-bold text-sm sm:text-base">{gameFeedback.message}</div>
                <p className="text-xs sm:text-sm opacity-90">{q.explanation}</p>
              </div>
              <button
                onClick={handleNextQuestion}
                className={`px-5 py-2.5 rounded-2xl text-white font-bold text-sm shadow-sm shrink-0 transition ${
                  gameFeedback.isCorrect
                    ? 'bg-[#4DB6AC] hover:bg-[#3d9c93]'
                    : 'bg-[#F48C8C] hover:bg-[#e57373]'
                }`}
              >
                {gameIndex + 1 >= lessonGames.length || gameHearts === 0
                  ? 'Xem kết quả'
                  : 'Câu tiếp theo →'}
              </button>
            </div>
          )}
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-[#FFF8F6] text-[#4A4453] flex flex-col font-sans">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:wght@400;500;600;700&family=Noto+Sans+SC:wght@400;500;700&display=swap');
        body {
          font-family: 'Be Vietnam Pro', system-ui, sans-serif;
          background-color: #FFF8F6;
        }
        .font-zh {
          font-family: 'Noto Sans SC', sans-serif;
        }
        .perspective-1000 {
          perspective: 1000px;
        }
        .transform-style-3d {
          transform-style: preserve-3d;
        }
        .backface-hidden {
          backface-visibility: hidden;
        }
        .rotate-y-180 {
          transform: rotateY(180deg);
        }
      `}</style>

      {toastMsg && (
        <div className="fixed bottom-5 right-5 z-50 max-w-sm animate-bounce">
          <div className={`flex items-center gap-3 px-4 py-3 rounded-2xl shadow-lg border-2 ${
            toastMsg.type === 'error'
              ? 'bg-[#FFF0EE] border-[#F48C8C] text-[#B74E4E]'
              : toastMsg.type === 'success'
              ? 'bg-[#EEFAF4] border-[#4DB6AC] text-[#2E7D6F]'
              : 'bg-[#F5F0FA] border-[#9575CD] text-[#6A4C93]'
          }`}>
            <Info className="w-5 h-5 shrink-0" />
            <p className="text-sm font-medium">{toastMsg.message}</p>
            <button onClick={() => setToastMsg(null)} className="ml-auto p-1 hover:opacity-70">
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      <header className="sticky top-0 z-40 bg-white/85 backdrop-blur-md border-b-2 border-[#FFB5A7]/25">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div
            onClick={() => { stopSpeaking(); setActiveTab('dashboard'); }}
            className="flex items-center gap-2.5 cursor-pointer"
          >
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-[#FFB5A7] to-[#F48C8C] flex items-center justify-center text-white font-bold shadow-sm font-zh text-lg">
              汉
            </div>
            <div>
              <h1 className="font-bold text-[#4A4453] leading-tight text-base sm:text-lg">
                Hán Ngữ HSK
              </h1>
              <p className="text-[11px] text-[#9575CD] font-semibold hidden sm:block">
                Học vui cùng Bánh Bao 🐼
              </p>
            </div>
          </div>

          <nav className="hidden md:flex items-center gap-1 bg-[#FDF6FA] p-1 rounded-2xl border border-[#D7BCE8]/40">
            <button
              onClick={() => { stopSpeaking(); setActiveTab('dashboard'); }}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold transition ${
                activeTab === 'dashboard'
                  ? 'bg-white text-[#F48C8C] shadow-sm'
                  : 'text-slate-600 hover:text-[#4A4453]'
              }`}
            >
              <BookOpen className="w-4 h-4" />
              Lộ trình
            </button>
            <button
              onClick={() => { stopSpeaking(); setActiveTab('lesson'); }}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold transition ${
                activeTab === 'lesson' && lessonSubTab !== 'game'
                  ? 'bg-white text-[#4DB6AC] shadow-sm'
                  : 'text-slate-600 hover:text-[#4A4453]'
              }`}
            >
              <Layers className="w-4 h-4" />
              Bài {currentLesson.number}
            </button>
            <button
              onClick={() => { stopSpeaking(); setActiveTab('game'); resetGame(); }}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold transition ${
                activeTab === 'game' || (activeTab === 'lesson' && lessonSubTab === 'game')
                  ? 'bg-gradient-to-r from-[#D7BCE8] to-[#FFB5A7]/80 text-[#4A4453] shadow-sm'
                  : 'text-slate-600 hover:text-[#4A4453]'
              }`}
            >
              <Gamepad2 className="w-4 h-4" />
              Luyện ngữ cảnh
            </button>
            <button
              onClick={() => { stopSpeaking(); setActiveTab('pronunciation'); }}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold transition ${
                activeTab === 'pronunciation'
                  ? 'bg-white text-[#9575CD] shadow-sm'
                  : 'text-slate-600 hover:text-[#4A4453]'
              }`}
            >
              <Mic2 className="w-4 h-4" />
              Phát âm
            </button>
          </nav>

          <div className="flex items-center gap-3">
            <div className="hidden sm:flex items-center gap-1.5 bg-[#FDF6FA] px-3 py-1.5 rounded-2xl border border-[#D7BCE8]/40">
              <Volume2 className="w-4 h-4 text-[#4DB6AC]" />
              <span className="text-xs font-medium text-slate-600">Tốc độ:</span>
              <button
                onClick={() => setAudioSpeed(0.75)}
                className={`px-2 py-0.5 text-xs rounded-lg font-bold transition ${
                  audioSpeed === 0.75 ? 'bg-[#4DB6AC] text-white' : 'text-slate-600 hover:bg-slate-200'
                }`}
              >
                0.75x
              </button>
              <button
                onClick={() => setAudioSpeed(1.0)}
                className={`px-2 py-0.5 text-xs rounded-lg font-bold transition ${
                  audioSpeed === 1.0 ? 'bg-[#4DB6AC] text-white' : 'text-slate-600 hover:bg-slate-200'
                }`}
              >
                1.0x
              </button>
            </div>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 rounded-xl text-slate-600 hover:bg-[#FDF6FA]"
              aria-label="Menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden border-t border-[#FFB5A7]/20 bg-white px-4 py-3 space-y-2 shadow-sm">
            <button
              onClick={() => { stopSpeaking(); setActiveTab('dashboard'); setMobileMenuOpen(false); }}
              className={`w-full flex items-center gap-2 px-3 py-2.5 rounded-xl text-sm font-semibold ${
                activeTab === 'dashboard' ? 'bg-[#FFF8F6] text-[#F48C8C]' : 'text-slate-700'
              }`}
            >
              <BookOpen className="w-4 h-4" /> Lộ trình bài học
            </button>
            <button
              onClick={() => { stopSpeaking(); setActiveTab('lesson'); setMobileMenuOpen(false); }}
              className={`w-full flex items-center gap-2 px-3 py-2.5 rounded-xl text-sm font-semibold ${
                activeTab === 'lesson' ? 'bg-[#EEFAF4] text-[#4DB6AC]' : 'text-slate-700'
              }`}
            >
              <Layers className="w-4 h-4" /> Đang học: Bài {currentLesson.number}
            </button>
            <button
              onClick={() => { stopSpeaking(); setActiveTab('game'); resetGame(); setMobileMenuOpen(false); }}
              className={`w-full flex items-center gap-2 px-3 py-2.5 rounded-xl text-sm font-semibold ${
                activeTab === 'game' ? 'bg-[#F5F0FA] text-[#9575CD]' : 'text-slate-700'
              }`}
            >
              <Gamepad2 className="w-4 h-4" /> 🎮 Luyện ngữ cảnh
            </button>
            <button
              onClick={() => { stopSpeaking(); setActiveTab('pronunciation'); setMobileMenuOpen(false); }}
              className={`w-full flex items-center gap-2 px-3 py-2.5 rounded-xl text-sm font-semibold ${
                activeTab === 'pronunciation' ? 'bg-[#F5F0FA] text-[#9575CD]' : 'text-slate-700'
              }`}
            >
              <Mic2 className="w-4 h-4" /> Học phát âm (Pinyin)
            </button>
          </div>
        )}
      </header>

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        {activeTab === 'dashboard' && (
          <div className="space-y-8">
            <div className="bg-gradient-to-r from-[#FFB5A7]/50 via-[#FDF6FA] to-[#A8E6CF]/50 rounded-3xl p-6 sm:p-8 border-2 border-white shadow-md shadow-[#FFB5A7]/15 flex flex-col md:flex-row items-center justify-between gap-6">
              <div className="flex flex-col sm:flex-row items-center gap-5 text-center sm:text-left">
                <div className="bg-white/80 p-3 rounded-3xl shadow-sm border border-[#FFB5A7]/30">
                  <PandaMascot mood="cheer" className="w-24 h-24 sm:w-28 sm:h-28" />
                </div>
                <div className="space-y-2 max-w-lg">
                  <div className="inline-flex items-center gap-1.5 bg-white/80 px-3 py-1 rounded-full text-xs font-bold text-[#9575CD] shadow-sm">
                    <Sparkles className="w-3.5 h-3.5" /> Giáo trình Chuẩn HSK • Tông Pastel
                  </div>
                  <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#4A4453]">
                    Chào bạn! Học tiếng Trung cùng Bánh Bao nhé 🐼
                  </h2>
                  <p className="text-slate-600 text-sm sm:text-base">
                    Từ vựng, Ngữ pháp, Hội thoại sinh động và Mini-game luyện ngữ cảnh siêu vui.
                  </p>
                </div>
              </div>

              <div className="flex gap-3 w-full md:w-auto">
                <div className="flex-1 md:w-36 bg-white/90 rounded-2xl p-4 border-2 border-[#A8E6CF]/60 shadow-sm text-center">
                  <div className="flex items-center justify-center gap-1.5 text-[#4DB6AC] text-xs font-bold mb-1">
                    <Award className="w-4 h-4" /> Đã học xong
                  </div>
                  <div className="text-2xl font-bold text-[#4A4453]">
                    {completedHsk1Count}/{totalHsk1Lessons}
                  </div>
                  <div className="text-[11px] text-slate-500">bài HSK 1</div>
                </div>
                <div className="flex-1 md:w-36 bg-white/90 rounded-2xl p-4 border-2 border-[#FFB5A7]/60 shadow-sm text-center">
                  <div className="flex items-center justify-center gap-1.5 text-[#F48C8C] text-xs font-bold mb-1">
                    <Flame className="w-4 h-4" /> Đã thuộc từ
                  </div>
                  <div className="text-2xl font-bold text-[#4A4453]">
                    {masteredWords.length}/{totalVocabCount}
                  </div>
                  <div className="text-[11px] text-slate-500">từ vựng</div>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-3 overflow-x-auto pb-1">
              {HSK_DATA.map((lvl) => (
                <button
                  key={lvl.level}
                  onClick={() => setSelectedLevel(lvl.level)}
                  className={`px-5 py-2.5 rounded-2xl font-bold text-sm transition whitespace-nowrap border-2 ${
                    selectedLevel === lvl.level
                      ? 'bg-[#4A4453] text-white border-[#4A4453] shadow-sm'
                      : 'bg-white text-slate-600 border-[#D7BCE8]/40 hover:border-[#9575CD]'
                  }`}
                >
                  {lvl.title}
                </button>
              ))}
            </div>

            <div className="bg-white rounded-3xl p-5 border-2 border-[#A8E6CF]/40 shadow-sm">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-bold text-[#4A4453]">
                  Tiến độ {currentLevelObj.level}
                </span>
                <span className="text-sm font-bold text-[#4DB6AC]">
                  {Math.round(
                    (currentLevelObj.lessons.filter((l) => completedLessons.includes(l.id)).length /
                      currentLevelObj.lessons.length) *
                      100
                  )}
                  %
                </span>
              </div>
              <div className="w-full h-3.5 bg-[#FFF8F6] rounded-full overflow-hidden border border-[#A8E6CF]/40 p-0.5">
                <div
                  className="h-full bg-gradient-to-r from-[#A8E6CF] to-[#4DB6AC] rounded-full transition-all duration-500"
                  style={{
                    width: `${
                      (currentLevelObj.lessons.filter((l) => completedLessons.includes(l.id)).length /
                        currentLevelObj.lessons.length) *
                      100
                    }%`
                  }}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {currentLevelObj.lessons.map((lesson) => {
                const isCompleted = completedLessons.includes(lesson.id);
                const masteredInLesson = lesson.vocab.filter((v) => masteredWords.includes(v.id)).length;
                return (
                  <div
                    key={lesson.id}
                    onClick={() => openLesson(lesson.id)}
                    className="group bg-white rounded-3xl p-6 border-2 border-slate-100 hover:border-[#FFB5A7] hover:shadow-lg hover:shadow-[#FFB5A7]/15 transition cursor-pointer flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between mb-4">
                        <span className="px-3 py-1 bg-[#FFE8A3]/60 text-amber-900 text-xs font-bold rounded-full">
                          Bài {lesson.number}
                        </span>
                        {isCompleted ? (
                          <span className="flex items-center gap-1 text-[#4DB6AC] text-xs font-bold">
                            <CheckCircle2 className="w-4 h-4" /> Đã xong
                          </span>
                        ) : (
                          <span className="flex items-center gap-1 text-slate-400 text-xs font-medium">
                            <Circle className="w-4 h-4" /> Chưa xong
                          </span>
                        )}
                      </div>
                      <h3 className="text-2xl font-bold font-zh text-[#4A4453] group-hover:text-[#F48C8C] transition mb-1">
                        {lesson.title}
                      </h3>
                      <p className="text-sm font-bold text-[#4DB6AC] mb-2">
                        {lesson.pinyin}
                      </p>
                      <p className="text-sm font-semibold text-slate-700 mb-2">
                        {lesson.meaning}
                      </p>
                      <p className="text-xs text-slate-500 leading-relaxed mb-4">
                        {lesson.description}
                      </p>
                    </div>

                    <div className="pt-4 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
                      <span>{lesson.vocab.length} từ • {lesson.contextGames?.length || 0} game</span>
                      <span className="font-bold text-[#9575CD]">
                        {masteredInLesson}/{lesson.vocab.length} đã thuộc
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {activeTab === 'game' && (
          <div className="space-y-6">
            <div className="bg-white rounded-3xl p-5 border-2 border-[#D7BCE8]/40 shadow-sm flex flex-wrap items-center justify-between gap-4">
              <div>
                <h2 className="text-xl sm:text-2xl font-bold text-[#4A4453] flex items-center gap-2">
                  🎮 Luyện ngữ cảnh — Bài {currentLesson.number}: {currentLesson.title}
                </h2>
                <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
                  Chọn bài học để đổi bộ câu hỏi tình huống tương ứng
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                {HSK_DATA[0].lessons.map((l) => (
                  <button
                    key={l.id}
                    onClick={() => {
                      setSelectedLessonId(l.id);
                      resetGame();
                    }}
                    className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition border ${
                      selectedLessonId === l.id
                        ? 'bg-[#9575CD] text-white border-[#9575CD]'
                        : 'bg-[#FDF6FA] text-slate-600 border-[#D7BCE8]/50 hover:border-[#9575CD]'
                    }`}
                  >
                    Bài {l.number}
                  </button>
                ))}
              </div>
            </div>

            {renderContextGame()}
          </div>
        )}

        {activeTab === 'lesson' && (
          <div className="space-y-6">
            <div className="bg-white rounded-3xl p-6 border-2 border-[#FFB5A7]/30 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <button
                  onClick={() => { stopSpeaking(); setActiveTab('dashboard'); }}
                  className="inline-flex items-center gap-1 text-xs font-bold text-slate-500 hover:text-[#F48C8C] mb-2"
                >
                  <ChevronLeft className="w-4 h-4" /> Quay lại lộ trình
                </button>
                <div className="flex items-center gap-3 flex-wrap">
                  <span className="px-3 py-1 bg-[#D7BCE8]/40 text-[#6A4C93] text-xs font-bold rounded-xl">
                    Bài {currentLesson.number}
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-bold font-zh text-[#4A4453]">
                    {currentLesson.title}
                  </h2>
                  <button
                    onClick={() => speakChinese(currentLesson.title)}
                    className="p-2 rounded-full bg-[#A8E6CF]/40 text-[#2E7D6F] hover:bg-[#A8E6CF]/70 transition"
                    title="Nghe tiêu đề bài học"
                  >
                    <Volume2 className="w-4 h-4" />
                  </button>
                </div>
                <p className="text-sm text-slate-600 mt-1">
                  <span className="text-[#4DB6AC] font-bold">{currentLesson.pinyin}</span> — {currentLesson.meaning}
                </p>
              </div>

              <button
                onClick={() => toggleCompletedLesson(currentLesson.id)}
                className={`flex items-center justify-center gap-2 px-5 py-2.5 rounded-2xl font-bold text-sm transition shrink-0 ${
                  completedLessons.includes(currentLesson.id)
                    ? 'bg-[#4DB6AC] text-white hover:bg-[#3d9c93]'
                    : 'bg-[#FFF8F6] text-[#4A4453] hover:bg-[#FFB5A7]/25 border-2 border-[#FFB5A7]/50'
                }`}
              >
                <CheckCircle2 className="w-4 h-4" />
                {completedLessons.includes(currentLesson.id) ? 'Đã hoàn thành bài' : 'Đánh dấu hoàn thành'}
              </button>
            </div>

            <div className="flex gap-2 border-b-2 border-[#FFB5A7]/20 overflow-x-auto pb-2.5">
              <button
                onClick={() => { stopSpeaking(); setLessonSubTab('vocab'); }}
                className={`flex items-center gap-2 px-4 py-2 rounded-2xl text-sm font-bold whitespace-nowrap transition ${
                  lessonSubTab === 'vocab'
                    ? 'bg-[#F48C8C] text-white shadow-sm'
                    : 'bg-white text-slate-600 hover:bg-[#FFF8F6]'
                }`}
              >
                <BookOpen className="w-4 h-4" /> Từ vựng ({currentLesson.vocab.length})
              </button>
              <button
                onClick={() => { stopSpeaking(); setLessonSubTab('grammar'); }}
                className={`flex items-center gap-2 px-4 py-2 rounded-2xl text-sm font-bold whitespace-nowrap transition ${
                  lessonSubTab === 'grammar'
                    ? 'bg-[#9575CD] text-white shadow-sm'
                    : 'bg-white text-slate-600 hover:bg-[#FDF6FA]'
                }`}
              >
                <GraduationCap className="w-4 h-4" /> Ngữ pháp ({currentLesson.grammar.length})
              </button>
              <button
                onClick={() => { stopSpeaking(); setLessonSubTab('dialogue'); }}
                className={`flex items-center gap-2 px-4 py-2 rounded-2xl text-sm font-bold whitespace-nowrap transition ${
                  lessonSubTab === 'dialogue'
                    ? 'bg-[#4DB6AC] text-white shadow-sm'
                    : 'bg-white text-slate-600 hover:bg-[#EEFAF4]'
                }`}
              >
                <MessageSquare className="w-4 h-4" /> Hội thoại
              </button>
              <button
                onClick={() => { stopSpeaking(); setActiveReadingWord(null); setLessonSubTab('culture'); }}
                className={`flex items-center gap-2 px-4 py-2 rounded-2xl text-sm font-bold whitespace-nowrap transition ${
                  lessonSubTab === 'culture'
                    ? 'bg-[#FFE8A3] text-amber-950 shadow-sm border border-[#F59E0B]/40'
                    : 'bg-white text-slate-600 hover:bg-[#FFF9E6]'
                }`}
              >
                <Sparkles className="w-4 h-4" /> 📖 Đọc & Văn hóa
              </button>
              <button
                onClick={() => { stopSpeaking(); resetGame(); setLessonSubTab('game'); }}
                className={`flex items-center gap-2 px-4 py-2 rounded-2xl text-sm font-bold whitespace-nowrap transition ${
                  lessonSubTab === 'game'
                    ? 'bg-gradient-to-r from-[#D7BCE8] to-[#FFB5A7] text-[#4A4453] shadow-sm'
                    : 'bg-white text-slate-600 hover:bg-[#FDF6FA]'
                }`}
              >
                <Gamepad2 className="w-4 h-4" /> 🎮 Luyện ngữ cảnh
              </button>
            </div>

            {lessonSubTab === 'vocab' && (
              <div className="space-y-5">
                <div className="flex items-center justify-between flex-wrap gap-3">
                  <p className="text-sm text-slate-600">
                    Bấm biểu tượng loa để nghe phát âm chuẩn tiếng Trung ({audioSpeed}x).
                  </p>
                  <div className="flex bg-white p-1 rounded-2xl border border-[#FFB5A7]/40">
                    <button
                      onClick={() => setVocabMode('list')}
                      className={`px-4 py-1.5 rounded-xl text-xs font-bold transition ${
                        vocabMode === 'list' ? 'bg-[#FFB5A7]/40 text-[#4A4453]' : 'text-slate-500'
                      }`}
                    >
                      Danh sách từ
                    </button>
                    <button
                      onClick={() => { setVocabMode('flashcard'); setIsFlipped(false); setFlashcardIndex(0); }}
                      className={`px-4 py-1.5 rounded-xl text-xs font-bold transition ${
                        vocabMode === 'flashcard' ? 'bg-[#FFB5A7]/40 text-[#4A4453]' : 'text-slate-500'
                      }`}
                    >
                      Thẻ Flashcard
                    </button>
                  </div>
                </div>

                {vocabMode === 'list' ? (
                  <div className="bg-white rounded-3xl border-2 border-[#FFB5A7]/25 overflow-hidden shadow-sm">
                    <div className="overflow-x-auto">
                      <table className="w-full text-left border-collapse">
                        <thead>
                          <tr className="bg-[#FFF8F6] border-b border-[#FFB5A7]/25 text-xs font-bold text-[#9575CD] uppercase tracking-wider">
                            <th className="py-3.5 px-4">Chữ Hán</th>
                            <th className="py-3.5 px-4">Pinyin</th>
                            <th className="py-3.5 px-4">Loại từ</th>
                            <th className="py-3.5 px-4">Nghĩa tiếng Việt / English</th>
                            <th className="py-3.5 px-4 text-center">Nghe</th>
                            <th className="py-3.5 px-4 text-center">Đã thuộc</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                          {currentLesson.vocab.map((word) => {
                            const isMastered = masteredWords.includes(word.id);
                            return (
                              <tr key={word.id} className="hover:bg-[#FDF6FA] transition">
                                <td className="py-4 px-4 font-zh text-2xl font-bold text-[#4A4453]">
                                  {word.hanzi}
                                </td>
                                <td className="py-4 px-4 text-sm font-bold text-[#4DB6AC]">
                                  {word.pinyin}
                                </td>
                                <td className="py-4 px-4">
                                  <span className="px-2.5 py-0.5 bg-[#FFE8A3]/50 text-amber-900 rounded-lg text-xs font-semibold">
                                    {word.pos}
                                  </span>
                                </td>
                                <td className="py-4 px-4 text-sm text-slate-700 font-medium">
                                  <div>{word.meaning}</div>
                                  {word.english && <div className="text-xs text-slate-400 font-normal mt-1">{word.english}</div>}
                                </td>
                                <td className="py-4 px-4 text-center">
                                  <button
                                    onClick={() => speakChinese(word.hanzi)}
                                    className="p-2 rounded-full bg-[#A8E6CF]/40 text-[#2E7D6F] hover:bg-[#A8E6CF]/70 transition inline-flex"
                                    title="Nghe phát âm"
                                  >
                                    <Volume2 className="w-4 h-4" />
                                  </button>
                                </td>
                                <td className="py-4 px-4 text-center">
                                  <button
                                    onClick={() => toggleMasteredWord(word.id)}
                                    className={`p-2 rounded-full transition inline-flex ${
                                      isMastered
                                        ? 'bg-[#A8E6CF]/50 text-[#2E7D6F]'
                                        : 'bg-slate-100 text-slate-400 hover:text-slate-600'
                                    }`}
                                    title={isMastered ? 'Đã thuộc từ này' : 'Đánh dấu đã thuộc'}
                                  >
                                    <CheckCircle2 className="w-5 h-5" />
                                  </button>
                                </td>
                              </tr>
                            );
                          })}
                        </tbody>
                      </table>
                    </div>
                  </div>
                ) : (
                  <div className="max-w-lg mx-auto py-4 space-y-6">
                    <div className="flex items-center justify-between text-xs font-bold text-slate-500">
                      <span>Thẻ {flashcardIndex + 1} / {currentLesson.vocab.length}</span>
                      <span>Bấm vào thẻ để lật mặt sau</span>
                    </div>

                    {(() => {
                      const card = currentLesson.vocab[flashcardIndex];
                      const isMastered = masteredWords.includes(card.id);
                      return (
                        <>
                          <div
                            onClick={() => setIsFlipped(!isFlipped)}
                            className="perspective-1000 w-full h-72 cursor-pointer"
                          >
                            <div
                              className={`relative w-full h-full transition-transform duration-500 transform-style-3d ${
                                isFlipped ? 'rotate-y-180' : ''
                              }`}
                            >
                              <div className="absolute inset-0 backface-hidden bg-white rounded-3xl border-2 border-[#FFB5A7] shadow-md flex flex-col items-center justify-center p-6">
                                <span className="text-xs font-bold uppercase tracking-wider text-[#F48C8C] mb-3">
                                  Chữ Hán
                                </span>
                                <div className="font-zh text-6xl font-bold text-[#4A4453] mb-4">
                                  {card.hanzi}
                                </div>
                                <button
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    speakChinese(card.hanzi);
                                  }}
                                  className="flex items-center gap-2 px-4 py-2 bg-[#A8E6CF]/40 text-[#2E7D6F] rounded-full text-sm font-bold hover:bg-[#A8E6CF]/70 transition"
                                >
                                  <Volume2 className="w-4 h-4" /> Nghe phát âm
                                </button>
                              </div>

                              <div className="absolute inset-0 backface-hidden rotate-y-180 bg-gradient-to-br from-[#9575CD] to-[#D7BCE8] text-white rounded-3xl shadow-md flex flex-col items-center justify-center p-6 text-center">
                                <span className="px-3 py-1 bg-white/25 rounded-full text-xs font-bold mb-3">
                                  {card.pos}
                                </span>
                                <div className="text-3xl font-bold mb-2">
                                  {card.pinyin}
                                </div>
                                <div className="text-xl font-medium text-white/95 mb-1">
                                  {card.meaning}
                                </div>
                                {card.english && <div className="text-sm text-white/75 mb-4">{card.english}</div>}
                                <button
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    speakChinese(card.hanzi);
                                  }}
                                  className="flex items-center gap-2 px-4 py-2 bg-white/25 hover:bg-white/35 rounded-full text-sm font-bold transition"
                                >
                                  <Volume2 className="w-4 h-4" /> Nghe lại
                                </button>
                              </div>
                            </div>
                          </div>

                          <div className="flex items-center justify-between gap-3">
                            <button
                              onClick={() => {
                                setIsFlipped(false);
                                setFlashcardIndex((prev) =>
                                  prev === 0 ? currentLesson.vocab.length - 1 : prev - 1
                                );
                              }}
                              className="p-3 rounded-2xl bg-white border-2 border-[#D7BCE8]/40 hover:bg-[#FDF6FA] text-slate-700"
                            >
                              <ChevronLeft className="w-5 h-5" />
                            </button>

                            <button
                              onClick={() => toggleMasteredWord(card.id)}
                              className={`flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-2xl font-bold text-sm transition ${
                                isMastered
                                  ? 'bg-[#4DB6AC] text-white'
                                  : 'bg-white border-2 border-[#4DB6AC] text-[#2E7D6F] hover:bg-[#A8E6CF]/20'
                              }`}
                            >
                              <CheckCircle2 className="w-4 h-4" />
                              {isMastered ? 'Đã thuộc từ này' : 'Đánh dấu Đã thuộc'}
                            </button>

                            <button
                              onClick={() => {
                                setIsFlipped(false);
                                setFlashcardIndex((prev) =>
                                  prev === currentLesson.vocab.length - 1 ? 0 : prev + 1
                                );
                              }}
                              className="p-3 rounded-2xl bg-white border-2 border-[#D7BCE8]/40 hover:bg-[#FDF6FA] text-slate-700"
                            >
                              <ChevronRight className="w-5 h-5" />
                            </button>
                          </div>
                        </>
                      );
                    })()}
                  </div>
                )}
              </div>
            )}

            {lessonSubTab === 'grammar' && (
              <div className="space-y-6">
                {currentLesson.grammar.map((point, idx) => (
                  <div key={idx} className="bg-white rounded-3xl p-6 border-2 border-[#D7BCE8]/40 shadow-sm space-y-4">
                    <h3 className="text-lg font-bold text-[#4A4453]">
                      {point.title}
                    </h3>

                    <div className="bg-[#FDF6FA] border-2 border-[#D7BCE8] rounded-2xl px-4 py-3 text-[#6A4C93] font-bold text-sm">
                      {point.formula}
                    </div>

                    <p className="text-sm text-slate-600 leading-relaxed">
                      {point.explanation}
                    </p>

                    <div className="space-y-2.5 pt-2">
                      <div className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                        Ví dụ minh họa
                      </div>
                      {point.examples.map((ex, i) => (
                        <div
                          key={i}
                          className="flex items-start justify-between gap-3 bg-[#FFF8F6] rounded-2xl p-4 border border-[#FFB5A7]/30"
                        >
                          <div>
                            <p className="font-zh text-lg font-bold text-[#4A4453]">{ex.hanzi}</p>
                            <p className="text-sm text-[#4DB6AC] font-bold">{ex.pinyin}</p>
                            <p className="text-sm text-slate-600">{ex.meaning}</p>
                          </div>
                          <button
                            onClick={() => speakChinese(ex.hanzi)}
                            className="p-2 rounded-full bg-white border border-[#FFB5A7]/50 text-[#F48C8C] hover:bg-[#FFB5A7]/20 shrink-0"
                            title="Nghe câu ví dụ"
                          >
                            <Volume2 className="w-4 h-4" />
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {lessonSubTab === 'dialogue' && (
              <div className="space-y-6">
                <div className="flex flex-wrap items-center justify-between gap-3 bg-white p-4 rounded-3xl border-2 border-[#A8E6CF]/40">
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => setShowPinyin(!showPinyin)}
                      className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-bold transition border ${
                        showPinyin
                          ? 'bg-[#A8E6CF]/30 border-[#4DB6AC] text-[#2E7D6F]'
                          : 'bg-slate-50 border-slate-200 text-slate-500'
                      }`}
                    >
                      {showPinyin ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
                      Pinyin
                    </button>
                    <button
                      onClick={() => setShowTranslation(!showTranslation)}
                      className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-bold transition border ${
                        showTranslation
                          ? 'bg-[#D7BCE8]/30 border-[#9575CD] text-[#6A4C93]'
                          : 'bg-slate-50 border-slate-200 text-slate-500'
                      }`}
                    >
                      {showTranslation ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
                      Dịch nghĩa
                    </button>
                  </div>
                </div>

                {currentLesson.dialogues.map((dlg, dIdx) => (
                  <div key={dIdx} className="bg-white rounded-3xl border-2 border-[#A8E6CF]/30 shadow-sm overflow-hidden">
                    <div className="px-6 py-4 bg-[#EEFAF4] border-b border-[#A8E6CF]/30 flex items-center justify-between">
                      <h3 className="font-bold text-[#2E7D6F]">{dlg.title}</h3>
                      <button
                        onClick={() => playDialogueAll(dlg.lines)}
                        className={`flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-bold transition ${
                          isPlayingAll
                            ? 'bg-[#F48C8C] text-white'
                            : 'bg-[#4DB6AC] text-white hover:bg-[#3d9c93]'
                        }`}
                      >
                        {isPlayingAll ? (
                          <>
                            <Square className="w-3.5 h-3.5 fill-current" /> Dừng
                          </>
                        ) : (
                          <>
                            <Play className="w-3.5 h-3.5 fill-current" /> Nghe cả đoạn
                          </>
                        )}
                      </button>
                    </div>

                    <div className="p-6 space-y-4">
                      {dlg.lines.map((line, lIdx) => (
                        <div key={lIdx} className="flex items-start gap-4">
                          <CharacterAvatar role={line.role} />
                          <div className="flex-1 bg-[#FFF8F6] rounded-3xl rounded-tl-none p-4 border border-[#FFB5A7]/30">
                            <div className="text-xs font-bold text-[#F48C8C] mb-1">
                              {line.role}
                            </div>
                            <p className="font-zh text-xl font-bold text-[#4A4453] mb-1">
                              {line.hanzi}
                            </p>
                            {showPinyin && (
                              <p className="text-sm font-bold text-[#4DB6AC] mb-1">
                                {line.pinyin}
                              </p>
                            )}
                            {showTranslation && (
                              <p className="text-sm text-slate-600">
                                {line.meaning}
                              </p>
                            )}
                          </div>
                          <button
                            onClick={() => speakChinese(line.hanzi)}
                            className="p-2.5 rounded-full bg-[#A8E6CF]/40 text-[#2E7D6F] hover:bg-[#A8E6CF]/70 shrink-0 self-center"
                            title="Nghe câu này"
                          >
                            <Volume2 className="w-4 h-4" />
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {lessonSubTab === 'game' && renderContextGame()}

            {lessonSubTab === 'culture' && (
              <div className="space-y-6">
                {!currentLesson.cultureReading ? (
                  <div className="bg-white rounded-3xl p-8 text-center border-2 border-[#FFE8A3]">
                    <PandaMascot mood="thinking" className="w-24 h-24 mx-auto mb-3" />
                    <p className="text-slate-600 font-medium">
                      Bài đọc văn hóa cho bài học này đang được Bánh Bao biên soạn nhé!
                    </p>
                  </div>
                ) : (() => {
                  const reading = currentLesson.cultureReading;
                  const answeredCount = reading.questions.filter(
                    (q) => readingAnswers[q.id] !== undefined
                  ).length;
                  const correctCount = reading.questions.filter(
                    (q) => readingAnswers[q.id] === q.correctIndex
                  ).length;

                  return (
                    <>
                      <div className="bg-white rounded-3xl p-6 border-2 border-[#FFE8A3] shadow-sm space-y-5">
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                          <div>
                            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FFE8A3]/50 text-amber-900 text-xs font-bold mb-2">
                              <Sparkles className="w-3.5 h-3.5" /> Góc Đọc & Văn hóa (Shadowing)
                            </div>
                            <h3 className="font-zh text-2xl font-bold text-[#4A4453]">
                              {reading.titleZh}
                            </h3>
                            <p className="text-sm font-semibold text-[#4DB6AC] mt-0.5">
                              {reading.titleVi}
                            </p>
                          </div>

                          <div className="flex flex-wrap items-center gap-2">
                            <div className="flex items-center gap-1 bg-[#FFF8F6] px-2.5 py-1.5 rounded-2xl border border-[#FFB5A7]/40">
                              <button
                                onClick={() => setAudioSpeed(0.75)}
                                className={`px-2 py-0.5 text-xs rounded-lg font-bold transition ${
                                  audioSpeed === 0.75 ? 'bg-[#F48C8C] text-white' : 'text-slate-600'
                                }`}
                              >
                                0.75x Chậm
                              </button>
                              <button
                                onClick={() => setAudioSpeed(1.0)}
                                className={`px-2 py-0.5 text-xs rounded-lg font-bold transition ${
                                  audioSpeed === 1.0 ? 'bg-[#F48C8C] text-white' : 'text-slate-600'
                                }`}
                              >
                                1.0x
                              </button>
                            </div>

                            <button
                              onClick={() => playReadingAll(reading.sentences)}
                              className={`flex items-center gap-2 px-4 py-2 rounded-2xl text-xs font-bold transition shadow-sm ${
                                isPlayingReadingAll
                                  ? 'bg-[#F48C8C] text-white'
                                  : 'bg-[#4DB6AC] text-white hover:bg-[#3d9c93]'
                              }`}
                            >
                              {isPlayingReadingAll ? (
                                <>
                                  <Square className="w-3.5 h-3.5 fill-current" /> Dừng đọc
                                </>
                              ) : (
                                <>
                                  <Play className="w-3.5 h-3.5 fill-current" /> Nghe cả đoạn
                                </>
                              )}
                            </button>
                          </div>
                        </div>

                        <div className="flex items-start gap-4 bg-[#FFF9E6] border-2 border-[#FFE8A3] rounded-3xl p-4">
                          <PandaMascot mood="cheer" className="w-16 h-16 shrink-0" />
                          <p className="text-xs sm:text-sm text-amber-950 font-medium leading-relaxed self-center">
                            {reading.mascotTip}
                          </p>
                        </div>

                        <div className="flex flex-wrap items-center gap-2 pt-1">
                          <button
                            onClick={() => setShowReadingPinyin(!showReadingPinyin)}
                            className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-bold border transition ${
                              showReadingPinyin
                                ? 'bg-[#A8E6CF]/30 border-[#4DB6AC] text-[#2E7D6F]'
                                : 'bg-slate-50 border-slate-200 text-slate-500'
                            }`}
                          >
                            {showReadingPinyin ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
                            Pinyin
                          </button>
                          <button
                            onClick={() => setShowReadingTranslation(!showReadingTranslation)}
                            className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-bold border transition ${
                              showReadingTranslation
                                ? 'bg-[#D7BCE8]/30 border-[#9575CD] text-[#6A4C93]'
                                : 'bg-slate-50 border-slate-200 text-slate-500'
                            }`}
                          >
                            {showReadingTranslation ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
                            Dịch nghĩa
                          </button>
                          <button
                            onClick={() => setShowPauseMarks(!showPauseMarks)}
                            className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-bold border transition ${
                              showPauseMarks
                                ? 'bg-[#FFE8A3]/60 border-[#F59E0B] text-amber-900'
                                : 'bg-slate-50 border-slate-200 text-slate-500'
                            }`}
                          >
                            Ngắt nghỉ ( / )
                          </button>
                          <span className="text-[11px] text-slate-400 ml-auto">
                            Bấm vào từ được tô vàng để xem nghĩa & nghe mẫu
                          </span>
                        </div>
                      </div>

                      {activeReadingWord && (
                        <div className="bg-[#EEFAF4] border-2 border-[#4DB6AC] rounded-2xl px-5 py-3.5 flex items-center justify-between gap-4 shadow-sm">
                          <div className="flex items-center gap-3 flex-wrap">
                            <span className="font-zh text-2xl font-bold text-[#4A4453]">
                              {activeReadingWord.hanzi}
                            </span>
                            <span className="text-sm font-bold text-[#4DB6AC]">
                              {activeReadingWord.pinyin}
                            </span>
                            <span className="text-sm text-slate-700 font-medium">
                              — {activeReadingWord.meaning}
                            </span>
                          </div>
                          <div className="flex items-center gap-2 shrink-0">
                            <button
                              onClick={() => speakChinese(activeReadingWord.hanzi)}
                              className="p-2 rounded-full bg-white text-[#2E7D6F] hover:bg-[#A8E6CF]/40 transition border border-[#4DB6AC]/40"
                            >
                              <Volume2 className="w-4 h-4" />
                            </button>
                            <button
                              onClick={() => setActiveReadingWord(null)}
                              className="p-1.5 rounded-full text-slate-400 hover:text-slate-600"
                            >
                              <X className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                      )}

                      <div className="bg-white rounded-3xl p-6 border-2 border-[#A8E6CF]/40 shadow-sm space-y-4">
                        {reading.sentences.map((s, idx) => (
                          <div
                            key={idx}
                            className="flex items-start justify-between gap-4 p-4 rounded-2xl bg-[#FFF8F6] border border-[#FFB5A7]/30 hover:border-[#FFB5A7] transition"
                          >
                            <div className="space-y-1 flex-1">
                              <p className="font-zh text-xl sm:text-2xl font-bold text-[#4A4453] leading-relaxed">
                                {renderHighlightedSentence(
                                  showPauseMarks ? s.hanziPause : s.hanzi,
                                  s.highlights,
                                  currentLesson.vocab
                                )}
                              </p>
                              {showReadingPinyin && (
                                <p className="text-sm font-bold text-[#4DB6AC]">{s.pinyin}</p>
                              )}
                              {showReadingTranslation && (
                                <p className="text-sm text-slate-600">{s.meaning}</p>
                              )}
                            </div>
                            <button
                              onClick={() => speakChinese(s.hanzi)}
                              className="p-2.5 rounded-full bg-white border border-[#A8E6CF] text-[#2E7D6F] hover:bg-[#A8E6CF]/30 shrink-0 self-center transition"
                              title="Nghe câu này"
                            >
                              <Volume2 className="w-4 h-4" />
                            </button>
                          </div>
                        ))}
                      </div>

                      <div className="bg-white rounded-3xl p-6 border-2 border-[#D7BCE8]/50 shadow-sm space-y-5">
                        <div className="flex flex-wrap items-center justify-between gap-3">
                          <div className="flex items-center gap-3">
                            <PandaMascot
                              mood={
                                answeredCount === 0
                                  ? 'thinking'
                                  : correctCount === answeredCount
                                  ? 'cheer'
                                  : 'happy'
                              }
                              className="w-14 h-14"
                            />
                            <div>
                              <h4 className="text-lg font-bold text-[#4A4453]">
                                Câu hỏi đọc hiểu
                              </h4>
                              <p className="text-xs text-slate-500">
                                Kiểm tra nhanh nội dung và điểm văn hóa bạn vừa đọc nhé!
                              </p>
                            </div>
                          </div>

                          <div className="px-4 py-1.5 rounded-full bg-[#D7BCE8]/30 border border-[#D7BCE8] text-xs font-bold text-[#6A4C93]">
                            Điểm: {correctCount}/{reading.questions.length}
                          </div>
                        </div>

                        <div className="space-y-4">
                          {reading.questions.map((q, qIdx) => {
                            const picked = readingAnswers[q.id];
                            const isAnswered = picked !== undefined;
                            const isCorrect = picked === q.correctIndex;

                            return (
                              <div
                                key={q.id}
                                className="p-4 rounded-2xl bg-[#FDF6FA] border border-[#D7BCE8]/40 space-y-3"
                              >
                                <p className="text-sm font-bold text-[#4A4453]">
                                  Câu {qIdx + 1}: {q.question}
                                </p>
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                                  {q.options.map((opt, oIdx) => {
                                    let btnStyle =
                                      'bg-white border-slate-200 hover:border-[#9575CD] text-[#4A4453]';
                                    if (isAnswered) {
                                      if (oIdx === q.correctIndex) {
                                        btnStyle =
                                          'bg-[#A8E6CF]/35 border-[#4DB6AC] text-[#2E7D6F] font-bold';
                                      } else if (oIdx === picked) {
                                        btnStyle =
                                          'bg-[#FFB5A7]/35 border-[#F48C8C] text-[#B74E4E] font-bold';
                                      } else {
                                        btnStyle = 'bg-slate-50 border-slate-100 opacity-60';
                                      }
                                    }
                                    return (
                                      <button
                                        key={oIdx}
                                        disabled={isAnswered}
                                        onClick={() => {
                                          setReadingAnswers((prev) => ({
                                            ...prev,
                                            [q.id]: oIdx
                                          }));
                                          if (oIdx === q.correctIndex) {
                                            showToast('Chính xác! Bánh Bao khen bạn 🎉', 'success');
                                          }
                                        }}
                                        className={`text-left px-4 py-2.5 rounded-xl border-2 text-sm transition ${btnStyle}`}
                                      >
                                        {opt}
                                      </button>
                                    );
                                  })}
                                </div>

                                {isAnswered && (
                                  <div
                                    className={`text-xs sm:text-sm rounded-xl px-3.5 py-2.5 border ${
                                      isCorrect
                                        ? 'bg-[#EEFAF4] border-[#4DB6AC]/40 text-[#2E7D6F]'
                                        : 'bg-[#FFF0EE] border-[#F48C8C]/40 text-[#B74E4E]'
                                    }`}
                                  >
                                    <span className="font-bold">
                                      {isCorrect ? 'Đúng rồi! ' : 'Chưa đúng rồi! '}
                                    </span>
                                    {q.explanation}
                                  </div>
                                )}
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    </>
                  );
                })()}
              </div>
            )}
          </div>
        )}

        {activeTab === 'pronunciation' && (
          <div className="space-y-8">
            <div className="bg-white rounded-3xl p-6 border-2 border-[#D7BCE8]/40 shadow-sm flex flex-col sm:flex-row items-center gap-5">
              <PandaMascot mood="happy" className="w-20 h-20 shrink-0" />
              <div>
                <h2 className="text-2xl font-bold text-[#4A4453] mb-1">
                  Phòng Luyện Phát Âm (Pinyin Lab)
                </h2>
                <p className="text-sm text-slate-600">
                  Nắm vững 4 thanh điệu, Thanh mẫu và Vận mẫu cơ bản là nền tảng quan trọng nhất khi học tiếng Trung. Bấm vào từng thẻ để nghe phát âm mẫu nhé!
                </p>
              </div>
            </div>

            <section className="space-y-4">
              <h3 className="text-lg font-bold text-[#4A4453] flex items-center gap-2">
                <span className="w-2.5 h-6 bg-[#9575CD] rounded-full inline-block" />
                4 Thanh điệu cơ bản (声调)
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {TONES_DATA.map((t) => (
                  <div
                    key={t.tone}
                    onClick={() => speakChinese(t.example.hanzi)}
                    className="bg-white rounded-3xl p-5 border-2 border-slate-100 hover:border-[#D7BCE8] hover:shadow-md transition cursor-pointer flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-bold text-[#4A4453]">{t.name}</span>
                        <span className="text-lg font-bold text-slate-400">{t.mark}</span>
                      </div>
                      <div className="bg-[#FDF6FA] rounded-2xl p-2 mb-3 border border-[#D7BCE8]/30">
                        <svg viewBox="0 0 120 90" className="w-full h-20">
                          <line x1="10" y1="20" x2="110" y2="20" stroke="#e2e8f0" strokeDasharray="3 3" />
                          <line x1="10" y1="45" x2="110" y2="45" stroke="#e2e8f0" strokeDasharray="3 3" />
                          <line x1="10" y1="70" x2="110" y2="70" stroke="#e2e8f0" strokeDasharray="3 3" />
                          <path
                            d={t.svgPath}
                            fill="none"
                            stroke={t.color}
                            strokeWidth="5"
                            strokeLinecap="round"
                          />
                        </svg>
                      </div>
                      <p className="text-xs font-bold text-slate-500 mb-2">{t.contour}</p>
                      <p className="text-xs text-slate-600 mb-4 leading-relaxed">{t.tip}</p>
                    </div>

                    <div className="flex items-center justify-between bg-[#FFF8F6] px-3.5 py-2 rounded-2xl border border-[#FFB5A7]/30">
                      <div>
                        <span className="font-bold text-[#F48C8C] mr-1.5">{t.example.pinyin}</span>
                        <span className="font-zh text-[#4A4453] font-bold">{t.example.hanzi}</span>
                        <span className="text-xs text-slate-500 ml-1">({t.example.meaning})</span>
                      </div>
                      <Volume2 className="w-4 h-4 text-[#F48C8C]" />
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <section className="space-y-4">
              <h3 className="text-lg font-bold text-[#4A4453] flex items-center gap-2">
                <span className="w-2.5 h-6 bg-[#4DB6AC] rounded-full inline-block" />
                Thanh mẫu (Phụ âm đầu - 声母)
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {INITIALS_DATA.map((grp, gIdx) => (
                  <div key={gIdx} className="bg-white rounded-3xl p-5 border-2 border-[#A8E6CF]/30 shadow-sm">
                    <h4 className="text-sm font-bold text-[#2E7D6F] mb-3">{grp.group}</h4>
                    <div className="space-y-2.5">
                      {grp.items.map((item, i) => (
                        <div
                          key={i}
                          onClick={() => speakChinese(item.sample.split(' ')[0])}
                          className="flex items-center justify-between p-3 rounded-2xl bg-[#EEFAF4]/60 hover:bg-[#A8E6CF]/30 cursor-pointer transition border border-[#A8E6CF]/30"
                        >
                          <div className="flex items-center gap-3">
                            <span className="w-9 h-9 rounded-xl bg-white border border-[#A8E6CF] flex items-center justify-center font-bold text-lg text-[#4A4453]">
                              {item.pinyin}
                            </span>
                            <div>
                              <div className="text-xs font-bold text-[#4A4453]">{item.sample}</div>
                              <div className="text-xs text-slate-500">{item.tip}</div>
                            </div>
                          </div>
                          <Volume2 className="w-4 h-4 text-[#4DB6AC] shrink-0" />
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <section className="space-y-4">
              <h3 className="text-lg font-bold text-[#4A4453] flex items-center gap-2">
                <span className="w-2.5 h-6 bg-[#F48C8C] rounded-full inline-block" />
                Vận mẫu (Nguyên âm - 韵母)
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {FINALS_DATA.map((grp, gIdx) => (
                  <div key={gIdx} className="bg-white rounded-3xl p-5 border-2 border-[#FFB5A7]/30 shadow-sm">
                    <h4 className="text-sm font-bold text-[#B74E4E] mb-3">{grp.group}</h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {grp.items.map((item, i) => (
                        <div
                          key={i}
                          onClick={() => speakChinese(item.sample.split(' ')[0])}
                          className="flex items-center justify-between p-3 rounded-2xl bg-[#FFF8F6] hover:bg-[#FFB5A7]/25 cursor-pointer transition border border-[#FFB5A7]/30"
                        >
                          <div>
                            <div className="font-bold text-base text-[#4A4453]">
                              {item.pinyin} <span className="text-xs font-normal text-slate-500">{item.sample}</span>
                            </div>
                            <div className="text-[11px] text-slate-500">{item.tip}</div>
                          </div>
                          <Volume2 className="w-4 h-4 text-[#F48C8C] shrink-0" />
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </div>
        )}
      </main>

      <footer className="bg-white border-t-2 border-[#FFB5A7]/20 py-5 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-500">
          <p>Hán Ngữ HSK — Học tiếng Trung vui vẻ cùng gấu trúc Bánh Bao 🐼</p>
          <p>Tiến độ học tập được lưu tự động trên trình duyệt của bạn.</p>
        </div>
      </footer>
    </div>
  );
}