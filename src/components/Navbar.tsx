import React from 'react';
import {
  GraduationCap,
  LayoutDashboard,
  BookOpen,
  Download,
  Flame,
  CheckCircle2,
  Sparkles,
  Layers
} from 'lucide-react';
import { ActiveView } from '../types';

interface NavbarProps {
  activeView: ActiveView;
  setActiveView: (view: ActiveView) => void;
  selectedPointTitle?: string;
  masteredCount: number;
  totalCount: number;
  onOpenExport: () => void;
  onOpenFlashcard: () => void;
  onOpenQuiz: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeView,
  setActiveView,
  selectedPointTitle,
  masteredCount,
  totalCount,
  onOpenExport,
  onOpenFlashcard,
  onOpenQuiz
}) => {
  const masteryPercentage = totalCount > 0 ? Math.round((masteredCount / totalCount) * 100) : 0;

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur border-b border-slate-200 shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo and Brand */}
          <div className="flex items-center space-x-3 cursor-pointer" onClick={() => setActiveView('dashboard')}>
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-blue-600 via-indigo-600 to-violet-600 flex items-center justify-center text-white shadow-md shadow-blue-500/20">
              <GraduationCap className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-bold text-lg tracking-tight text-slate-900">
                  初中数学知识库
                </span>
                <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-semibold bg-blue-100 text-blue-800">
                  七·八·九全阶段
                </span>
              </div>
              <p className="text-xs text-slate-700 hidden sm:block">
                考点体系 · 题型通法 · 进度追踪
              </p>
            </div>
          </div>

          {/* View Navigation Switcher */}
          <nav className="flex items-center bg-slate-100 p-1 rounded-xl border border-slate-200">
            <button
              id="nav-dashboard-btn"
              onClick={() => setActiveView('dashboard')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs sm:text-sm font-medium transition-all ${
                activeView === 'dashboard'
                  ? 'bg-white text-blue-700 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <LayoutDashboard className="w-4 h-4" />
              <span>主页仪表盘</span>
            </button>

            <button
              id="nav-detail-btn"
              onClick={() => setActiveView('detail')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs sm:text-sm font-medium transition-all ${
                activeView === 'detail'
                  ? 'bg-white text-blue-700 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
              title={selectedPointTitle ? `当前：${selectedPointTitle}` : '查看知识点详情'}
            >
              <BookOpen className="w-4 h-4" />
              <span className="max-w-[100px] truncate sm:max-w-none">
                {selectedPointTitle ? '知识点详情' : '详情页'}
              </span>
            </button>

            <button
              id="nav-flashcard-btn"
              onClick={onOpenFlashcard}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs sm:text-sm font-medium text-slate-600 hover:text-slate-900 hover:bg-slate-200/60 transition-all"
            >
              <Layers className="w-4 h-4 text-amber-500" />
              <span className="hidden md:inline">速记抽卡</span>
            </button>

            <button
              id="nav-quiz-btn"
              onClick={onOpenQuiz}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs sm:text-sm font-medium text-slate-600 hover:text-slate-900 hover:bg-slate-200/60 transition-all"
            >
              <Sparkles className="w-4 h-4 text-violet-500" />
              <span className="hidden md:inline">考点自测</span>
            </button>
          </nav>

          {/* Action Buttons: Overall Mastery & Export Progress */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Mastery Pill */}
            <div className="hidden lg:flex items-center gap-2 bg-slate-50 border border-slate-200 px-3 py-1.5 rounded-lg text-xs">
              <CheckCircle2 className="w-4 h-4 text-emerald-500" />
              <span className="text-slate-600">掌握进度:</span>
              <span className="font-bold text-slate-800">
                {masteredCount}/{totalCount}
              </span>
              <span className="bg-emerald-100 text-emerald-800 px-1.5 py-0.5 rounded-full font-bold">
                {masteryPercentage}%
              </span>
            </div>

            {/* Export Progress Button */}
            <button
              id="nav-export-btn"
              onClick={onOpenExport}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs sm:text-sm font-semibold bg-gradient-to-r from-blue-600 to-indigo-600 text-white hover:from-blue-700 hover:to-indigo-700 shadow-sm shadow-blue-500/20 active:scale-98 transition-all"
            >
              <Download className="w-4 h-4" />
              <span>导出进度表</span>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};
