import React, { useState } from 'react';
import {
  X,
  Sparkles,
  CheckCircle2,
  XCircle,
  HelpCircle,
  Trophy,
  RotateCcw,
  BookOpen
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { KnowledgePoint, StudyStatus } from '../types';

interface QuizModalProps {
  isOpen: boolean;
  onClose: () => void;
  points: KnowledgePoint[];
  onMarkMastered: (id: string) => void;
}

interface Question {
  point: KnowledgePoint;
  options: string[];
  correctIndex: number;
}

export const QuizModal: React.FC<QuizModalProps> = ({
  isOpen,
  onClose,
  points,
  onMarkMastered
}) => {
  const [questions, setQuestions] = useState<Question[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [score, setScore] = useState(0);
  const [quizFinished, setQuizFinished] = useState(false);

  // Generate 5 random questions
  const startNewQuiz = () => {
    if (points.length === 0) return;
    const shuffled = [...points].sort(() => Math.random() - 0.5);
    const sample = shuffled.slice(0, Math.min(5, shuffled.length));

    const generatedQuestions: Question[] = sample.map((pt) => {
      const otherPoints = points.filter((p) => p.id !== pt.id);
      const wrongSamples = otherPoints.sort(() => Math.random() - 0.5).slice(0, 3);
      const options = [pt.content, ...wrongSamples.map((w) => w.content)].sort(
        () => Math.random() - 0.5
      );
      const correctIndex = options.indexOf(pt.content);

      return {
        point: pt,
        options,
        correctIndex
      };
    });

    setQuestions(generatedQuestions);
    setCurrentIndex(0);
    setSelectedAnswer(null);
    setIsAnswered(false);
    setScore(0);
    setQuizFinished(false);
  };

  React.useEffect(() => {
    if (isOpen) {
      startNewQuiz();
    }
  }, [isOpen]);

  if (!isOpen || questions.length === 0) return null;

  const currentQ = questions[currentIndex];

  const handleSelectOption = (idx: number) => {
    if (isAnswered) return;
    setSelectedAnswer(idx);
    setIsAnswered(true);

    if (idx === currentQ.correctIndex) {
      setScore((s) => s + 1);
      onMarkMastered(currentQ.point.id);
      confetti({ particleCount: 35, spread: 40, origin: { y: 0.8 } });
    }
  };

  const handleNextQuestion = () => {
    if (currentIndex < questions.length - 1) {
      setCurrentIndex((i) => i + 1);
      setSelectedAnswer(null);
      setIsAnswered(false);
    } else {
      setQuizFinished(true);
      if (score >= 4) {
        confetti({ particleCount: 100, spread: 70, origin: { y: 0.6 } });
      }
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-xs animate-fadeIn">
      <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl border border-slate-200 relative overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-slate-100">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-violet-100 text-violet-700 flex items-center justify-center">
              <Sparkles className="w-4 h-4" />
            </div>
            <div>
              <h2 className="text-base font-bold text-slate-900">考点随堂快速自测</h2>
              <p className="text-xs text-slate-700">随机5题检测概念与公式掌握度</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="text-slate-400 hover:text-slate-600 p-1 rounded-lg hover:bg-slate-100 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {!quizFinished ? (
          <div className="mt-5 space-y-5">
            {/* Progress indicator */}
            <div className="flex items-center justify-between text-xs font-semibold text-slate-700">
              <span>第 {currentIndex + 1} / {questions.length} 题</span>
              <span className="text-violet-600">当前得分：{score} 分</span>
            </div>

            <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
              <div
                className="bg-violet-600 h-full transition-all duration-300 rounded-full"
                style={{ width: `${((currentIndex + 1) / questions.length) * 100}%` }}
              />
            </div>

            {/* Question Title */}
            <div className="p-4 bg-violet-50/60 border border-violet-100 rounded-2xl">
              <div className="flex items-center gap-2 text-xs font-bold text-violet-700 mb-1">
                <span className="px-2 py-0.5 rounded bg-violet-200 text-violet-900">
                  {currentQ.point.category}
                </span>
                <span>{currentQ.point.subcategory}</span>
              </div>
              <h3 className="text-base sm:text-lg font-bold text-slate-900 mt-1">
                请选择关于 “{currentQ.point.title}” 的正确表述或公式：
              </h3>
            </div>

            {/* Options */}
            <div className="space-y-2.5">
              {currentQ.options.map((opt, idx) => {
                let btnStyle = 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100';

                if (isAnswered) {
                  if (idx === currentQ.correctIndex) {
                    btnStyle = 'bg-emerald-50 border-emerald-500 text-emerald-900 font-bold';
                  } else if (idx === selectedAnswer) {
                    btnStyle = 'bg-red-50 border-red-400 text-red-900';
                  } else {
                    btnStyle = 'bg-slate-50 border-slate-200 text-slate-400 opacity-60';
                  }
                }

                return (
                  <button
                    key={idx}
                    disabled={isAnswered}
                    onClick={() => handleSelectOption(idx)}
                    className={`w-full text-left p-3.5 rounded-xl border text-xs sm:text-sm transition-all flex items-start gap-2.5 ${btnStyle}`}
                  >
                    <span className="w-5 h-5 rounded-full bg-white border border-slate-300 text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                      {String.fromCharCode(65 + idx)}
                    </span>
                    <span className="flex-1">{opt}</span>
                    {isAnswered && idx === currentQ.correctIndex && (
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    )}
                    {isAnswered && idx === selectedAnswer && idx !== currentQ.correctIndex && (
                      <XCircle className="w-4 h-4 text-red-500 shrink-0 mt-0.5" />
                    )}
                  </button>
                );
              })}
            </div>

            {/* Answer feedback & Next Button */}
            {isAnswered && (
              <div className="pt-2 flex items-center justify-between animate-fadeIn">
                <div className="text-xs font-medium">
                  {selectedAnswer === currentQ.correctIndex ? (
                    <span className="text-emerald-600 font-bold">🎉 回答正确！已为您自动标记为掌握</span>
                  ) : (
                    <span className="text-red-500">回答有误，请注意区分概念要点</span>
                  )}
                </div>

                <button
                  id="quiz-next-question-btn"
                  onClick={handleNextQuestion}
                  className="px-4 py-2 bg-violet-600 text-white rounded-xl text-xs font-bold hover:bg-violet-700 shadow-md shadow-violet-600/20 transition-colors"
                >
                  {currentIndex < questions.length - 1 ? '下一题' : '查看测试报告'}
                </button>
              </div>
            )}
          </div>
        ) : (
          /* Quiz Results screen */
          <div className="py-6 text-center space-y-5 animate-fadeIn">
            <div className="w-16 h-16 rounded-full bg-amber-100 text-amber-600 flex items-center justify-center mx-auto shadow-inner">
              <Trophy className="w-8 h-8" />
            </div>

            <div className="space-y-1">
              <h3 className="text-xl font-bold text-slate-900">自测测评完成！</h3>
              <p className="text-sm text-slate-700">
                本次测试答对 <strong className="text-violet-600 font-bold text-base">{score}</strong> / {questions.length} 道题
              </p>
            </div>

            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-600 leading-relaxed text-left">
              {score === 5 ? (
                <span>🌟 <strong>完美满分！</strong> 你对这部分核心概念理解十分深刻，继续保持！</span>
              ) : score >= 3 ? (
                <span>👍 <strong>基础扎实！</strong> 仍有部分易错细节需要巩固，建议针对错题做专项复习。</span>
              ) : (
                <span>📖 <strong>仍需努力！</strong> 建议回到仪表盘与知识点详情页，结合公式与经典例题再次研读。</span>
              )}
            </div>

            <div className="flex items-center justify-center gap-3 pt-2">
              <button
                onClick={startNewQuiz}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-slate-300 text-xs font-bold text-slate-700 hover:bg-slate-100 transition-colors"
              >
                <RotateCcw className="w-4 h-4" />
                <span>再测一组</span>
              </button>

              <button
                onClick={onClose}
                className="inline-flex items-center gap-1.5 px-5 py-2 rounded-xl bg-violet-600 text-white text-xs font-bold hover:bg-violet-700 shadow-md shadow-violet-600/20 transition-colors"
              >
                <span>完成返回</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
