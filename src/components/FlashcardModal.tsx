import React, { useState } from 'react';
import {
  X,
  RotateCw,
  CheckCircle2,
  Clock,
  Circle,
  ChevronLeft,
  ChevronRight,
  Shuffle,
  Sparkles,
  Layers
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { KnowledgePoint, UserProgressMap, StudyStatus } from '../types';

interface FlashcardModalProps {
  isOpen: boolean;
  onClose: () => void;
  points: KnowledgePoint[];
  progressMap: UserProgressMap;
  onUpdateStatus: (id: string, updates: { status: StudyStatus }) => void;
}

export const FlashcardModal: React.FC<FlashcardModalProps> = ({
  isOpen,
  onClose,
  points,
  progressMap,
  onUpdateStatus
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [deck, setDeck] = useState<KnowledgePoint[]>(points);

  if (!isOpen || deck.length === 0) return null;

  const currentPoint = deck[currentIndex];
  const currentStatus = progressMap[currentPoint.id]?.status || 'unlearned';

  const handleShuffle = () => {
    const shuffled = [...deck].sort(() => Math.random() - 0.5);
    setDeck(shuffled);
    setCurrentIndex(0);
    setIsFlipped(false);
  };

  const handleNext = () => {
    setIsFlipped(false);
    if (currentIndex < deck.length - 1) {
      setCurrentIndex((prev) => prev + 1);
    } else {
      setCurrentIndex(0);
    }
  };

  const handlePrev = () => {
    setIsFlipped(false);
    if (currentIndex > 0) {
      setCurrentIndex((prev) => prev - 1);
    }
  };

  const handleGrade = (status: StudyStatus) => {
    onUpdateStatus(currentPoint.id, { status });
    if (status === 'mastered') {
      confetti({
        particleCount: 50,
        spread: 50,
        origin: { y: 0.7 }
      });
    }
    handleNext();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-xs animate-fadeIn">
      <div className="bg-slate-900 text-white rounded-3xl max-w-xl w-full p-6 sm:p-8 shadow-2xl border border-slate-800 flex flex-col relative overflow-hidden">
        {/* Top Header */}
        <div className="flex items-center justify-between pb-4 border-b border-slate-800">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-amber-500/20 text-amber-400 flex items-center justify-center">
              <Layers className="w-4 h-4" />
            </div>
            <div>
              <h2 className="text-base font-bold text-white flex items-center gap-2">
                <span>知识点记忆卡片速记</span>
                <span className="text-xs font-normal text-slate-400">
                  ({currentIndex + 1} / {deck.length})
                </span>
              </h2>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleShuffle}
              title="随机乱序"
              className="p-1.5 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 transition-colors"
            >
              <Shuffle className="w-4 h-4" />
            </button>
            <button
              onClick={onClose}
              className="p-1.5 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="w-full bg-slate-800 h-1.5 rounded-full my-4 overflow-hidden">
          <div
            className="bg-gradient-to-r from-blue-500 to-indigo-500 h-full transition-all duration-300"
            style={{ width: `${((currentIndex + 1) / deck.length) * 100}%` }}
          />
        </div>

        {/* 3D Flip Card Container */}
        <div
          onClick={() => setIsFlipped(!isFlipped)}
          className="min-h-[280px] sm:min-h-[320px] bg-slate-800/80 hover:bg-slate-800 border border-slate-700/80 rounded-2xl p-6 sm:p-8 flex flex-col justify-between cursor-pointer transition-all duration-300 relative shadow-inner group"
        >
          {/* Card Front (Question / Title) */}
          {!isFlipped ? (
            <div className="flex flex-col justify-between h-full space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold px-2.5 py-1 rounded bg-blue-500/20 text-blue-300 border border-blue-500/30">
                  {currentPoint.category} · {currentPoint.subcategory}
                </span>
                <span className="text-xs text-slate-400">{currentPoint.grade}</span>
              </div>

              <div className="my-auto text-center py-6">
                <div className="text-xs text-slate-400 uppercase tracking-widest mb-2 font-semibold">
                  请回忆以下知识点的定义及公式
                </div>
                <h3 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
                  {currentPoint.title}
                </h3>
              </div>

              <div className="flex items-center justify-center gap-1.5 text-xs text-slate-400 group-hover:text-blue-400 transition-colors">
                <RotateCw className="w-3.5 h-3.5" />
                <span>点击卡片翻转查看详细答案与口诀</span>
              </div>
            </div>
          ) : (
            /* Card Back (Definition & Formula & Tips) */
            <div className="flex flex-col justify-between h-full space-y-4 animate-fadeIn">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-emerald-400 flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  考点释义与要点
                </span>
                <span className="text-xs text-slate-400">{currentPoint.title}</span>
              </div>

              <div className="space-y-3 my-auto py-2">
                <p className="text-sm sm:text-base text-slate-200 leading-relaxed font-medium">
                  {currentPoint.content}
                </p>

                {currentPoint.formula && (
                  <div className="p-3 bg-blue-950/60 border border-blue-500/30 rounded-xl font-mono text-sm text-blue-200 font-bold text-center">
                    {currentPoint.formula}
                  </div>
                )}

                {currentPoint.tips && (
                  <div className="p-2.5 bg-amber-950/40 border border-amber-500/30 rounded-lg text-xs text-amber-200">
                    💡 <strong>口诀/避坑：</strong>{currentPoint.tips}
                  </div>
                )}
              </div>

              <div className="text-center text-xs text-slate-400">
                再次点击可翻回正面
              </div>
            </div>
          )}
        </div>

        {/* Self-Rating Action Controls */}
        <div className="mt-6 space-y-3">
          <div className="text-xs text-slate-400 text-center font-medium">
            自测评估结果并进入下一张：
          </div>

          <div className="grid grid-cols-3 gap-2">
            <button
              onClick={() => handleGrade('unlearned')}
              className="py-2.5 px-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-bold text-slate-300 transition-colors border border-slate-700 flex items-center justify-center gap-1"
            >
              <Circle className="w-3.5 h-3.5 text-slate-400" />
              <span>未记住 (未学)</span>
            </button>

            <button
              onClick={() => handleGrade('learning')}
              className="py-2.5 px-3 rounded-xl bg-amber-500/20 hover:bg-amber-500/30 text-xs font-bold text-amber-300 transition-colors border border-amber-500/40 flex items-center justify-center gap-1"
            >
              <Clock className="w-3.5 h-3.5 text-amber-400" />
              <span>模棱两可 (学习中)</span>
            </button>

            <button
              onClick={() => handleGrade('mastered')}
              className="py-2.5 px-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-xs font-bold text-white transition-all shadow-md shadow-emerald-600/30 flex items-center justify-center gap-1"
            >
              <CheckCircle2 className="w-3.5 h-3.5 text-white" />
              <span>完全掌握 (已掌握)</span>
            </button>
          </div>

          {/* Navigation controls */}
          <div className="flex items-center justify-between pt-2">
            <button
              onClick={handlePrev}
              disabled={currentIndex === 0}
              className="text-xs text-slate-400 hover:text-white disabled:opacity-40 flex items-center gap-1"
            >
              <ChevronLeft className="w-4 h-4" /> 上一张
            </button>

            <button
              onClick={handleNext}
              className="text-xs text-blue-400 hover:text-blue-300 font-semibold flex items-center gap-1"
            >
              跳过 / 下一张 <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
