import React, { useState } from 'react';
import {
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  Bookmark,
  CheckCircle2,
  Clock,
  Circle,
  Sparkles,
  HelpCircle,
  Copy,
  Check,
  Edit3,
  Lightbulb,
  FileSpreadsheet,
  Share2,
  MonitorPlay,
  Maximize2,
  X
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { KnowledgePoint, UserProgress, StudyStatus } from '../types';

interface DetailViewProps {
  point: KnowledgePoint;
  allPoints: KnowledgePoint[];
  userProgress?: UserProgress;
  onUpdateStatus: (id: string, updates: Partial<UserProgress>) => void;
  onBackToDashboard: () => void;
  onSelectPoint: (point: KnowledgePoint) => void;
}

export const DetailView: React.FC<DetailViewProps> = ({
  point,
  allPoints,
  userProgress,
  onUpdateStatus,
  onBackToDashboard,
  onSelectPoint
}) => {
  const [copied, setCopied] = useState(false);
  const [noteText, setNoteText] = useState(userProgress?.notes || '');
  const [isEditingNote, setIsEditingNote] = useState(false);
  const [showSelfCheck, setShowSelfCheck] = useState(false);
  const [showInteractiveModal, setShowInteractiveModal] = useState(false);

  const status = userProgress?.status || 'unlearned';
  const isFavorite = !!userProgress?.isFavorite;

  // Find index in current list for prev/next navigation
  const currentIndex = allPoints.findIndex((p) => p.id === point.id);
  const prevPoint = currentIndex > 0 ? allPoints[currentIndex - 1] : null;
  const nextPoint = currentIndex < allPoints.length - 1 ? allPoints[currentIndex + 1] : null;

  // Same subcategory points
  const sameSubcategoryPoints = allPoints.filter(
    (p) => p.subcategory === point.subcategory && p.id !== point.id
  );

  const handleStatusChange = (newStatus: StudyStatus) => {
    onUpdateStatus(point.id, { status: newStatus });
    if (newStatus === 'mastered') {
      confetti({
        particleCount: 80,
        spread: 60,
        origin: { y: 0.6 }
      });
    }
  };

  const handleFavoriteToggle = () => {
    onUpdateStatus(point.id, { isFavorite: !isFavorite });
  };

  const handleSaveNote = () => {
    onUpdateStatus(point.id, { notes: noteText });
    setIsEditingNote(false);
  };

  const handleCopyContent = () => {
    const textToCopy = `【初中数学·${point.category}】${point.title}\n年级：${point.grade} | 子分类：${point.subcategory}\n\n内容：${point.content}\n${point.formula ? `公式：${point.formula}\n` : ''}${point.tips ? `易错警示：${point.tips}\n` : ''}`;
    navigator.clipboard.writeText(textToCopy);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 animate-fadeIn">
      {/* Top Navigation & Breadcrumbs */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-200">
        <div className="flex items-center gap-3">
          <button
            id="detail-back-btn"
            onClick={onBackToDashboard}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-sm font-medium transition-colors shadow-2xs"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>返回仪表盘</span>
          </button>

          {/* Breadcrumb path */}
          <div className="flex items-center text-xs sm:text-sm text-slate-700 overflow-x-auto whitespace-nowrap">
            <span className="hover:text-blue-600 cursor-pointer" onClick={onBackToDashboard}>
              全部考点
            </span>
            <span className="mx-1.5 text-slate-400">/</span>
            <span className="font-medium text-slate-700">{point.category}</span>
            <span className="mx-1.5 text-slate-400">/</span>
            <span className="font-medium text-blue-600 bg-blue-50 px-2 py-0.5 rounded">
              {point.subcategory}
            </span>
          </div>
        </div>

        {/* Previous / Next Switcher */}
        <div className="flex items-center gap-2 self-end sm:self-auto">
          <button
            id="detail-prev-btn"
            disabled={!prevPoint}
            onClick={() => prevPoint && onSelectPoint(prevPoint)}
            className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-medium border ${
              prevPoint
                ? 'bg-white hover:bg-slate-50 text-slate-700 border-slate-200 shadow-2xs'
                : 'bg-slate-100 text-slate-400 border-transparent cursor-not-allowed'
            }`}
          >
            <ChevronLeft className="w-4 h-4" />
            <span className="hidden sm:inline">上一知识点</span>
          </button>

          <span className="text-xs text-slate-700 font-mono px-1">
            {currentIndex + 1} / {allPoints.length}
          </span>

          <button
            id="detail-next-btn"
            disabled={!nextPoint}
            onClick={() => nextPoint && onSelectPoint(nextPoint)}
            className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-medium border ${
              nextPoint
                ? 'bg-white hover:bg-slate-50 text-slate-700 border-slate-200 shadow-2xs'
                : 'bg-slate-100 text-slate-400 border-transparent cursor-not-allowed'
            }`}
          >
            <span className="hidden sm:inline">下一知识点</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Main Knowledge Header Banner */}
      <div className="mt-6 bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 text-white rounded-2xl p-6 sm:p-8 shadow-xl relative overflow-hidden">
        <div className="absolute top-0 right-0 transform translate-x-12 -translate-y-12 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="flex flex-col md:flex-row md:items-start justify-between gap-6 relative z-10">
          <div className="space-y-3 flex-1">
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-2.5 py-1 rounded-md text-xs font-bold bg-blue-500/20 text-blue-200 border border-blue-400/30">
                {point.grade}
              </span>
              <span className="px-2.5 py-1 rounded-md text-xs font-semibold bg-white/10 text-slate-200">
                {point.subcategory}
              </span>
              {point.difficulty && (
                <span className="flex items-center gap-0.5 text-xs text-amber-300 bg-amber-400/10 px-2 py-0.5 rounded">
                  难度: {'★'.repeat(point.difficulty)}{'☆'.repeat(5 - point.difficulty)}
                </span>
              )}
            </div>

            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
              {point.title}
            </h1>

            <p className="text-slate-300 text-base leading-relaxed max-w-3xl">
              {point.content}
            </p>
          </div>

          {/* Quick Status Control Buttons inside Header */}
          <div className="flex flex-row md:flex-col gap-2 shrink-0 bg-white/10 backdrop-blur-md p-3 rounded-xl border border-white/15">
            <div className="text-[11px] font-semibold text-slate-300 mb-1 hidden md:block">
              当前学习掌握度
            </div>

            <div className="grid grid-cols-3 md:grid-cols-1 gap-1.5 w-full">
              <button
                id="status-btn-unlearned"
                onClick={() => handleStatusChange('unlearned')}
                className={`flex items-center justify-center md:justify-start gap-1.5 px-3 py-2 rounded-lg text-xs font-medium transition-all ${
                  status === 'unlearned'
                    ? 'bg-slate-700 text-white font-bold shadow-xs'
                    : 'text-slate-300 hover:bg-white/10'
                }`}
              >
                <Circle className="w-3.5 h-3.5 text-slate-400" />
                <span>未学习</span>
              </button>

              <button
                id="status-btn-learning"
                onClick={() => handleStatusChange('learning')}
                className={`flex items-center justify-center md:justify-start gap-1.5 px-3 py-2 rounded-lg text-xs font-medium transition-all ${
                  status === 'learning'
                    ? 'bg-amber-500 text-slate-900 font-bold shadow-xs'
                    : 'text-slate-300 hover:bg-white/10'
                }`}
              >
                <Clock className="w-3.5 h-3.5 text-amber-300" />
                <span>学习中</span>
              </button>

              <button
                id="status-btn-mastered"
                onClick={() => handleStatusChange('mastered')}
                className={`flex items-center justify-center md:justify-start gap-1.5 px-3 py-2 rounded-lg text-xs font-medium transition-all ${
                  status === 'mastered'
                    ? 'bg-emerald-500 text-white font-bold shadow-sm shadow-emerald-500/30'
                    : 'text-slate-300 hover:bg-white/10'
                }`}
              >
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-300" />
                <span>已掌握</span>
              </button>
            </div>

            <div className="flex items-center gap-1.5 pt-2 mt-1 border-t border-white/15">
              <button
                id="favorite-toggle-btn"
                onClick={handleFavoriteToggle}
                className={`flex-1 flex items-center justify-center gap-1 py-1.5 px-2 rounded-lg text-xs font-medium transition-colors ${
                  isFavorite
                    ? 'bg-amber-400/20 text-amber-300 border border-amber-400/30'
                    : 'text-slate-300 hover:bg-white/10'
                }`}
              >
                <Bookmark className={`w-3.5 h-3.5 ${isFavorite ? 'fill-amber-400 text-amber-400' : ''}`} />
                <span>{isFavorite ? '已收藏' : '收藏'}</span>
              </button>

              <button
                id="copy-content-btn"
                onClick={handleCopyContent}
                title="复制知识点摘要"
                className="flex items-center justify-center py-1.5 px-2 rounded-lg text-xs text-slate-300 hover:bg-white/10 transition-colors"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-8">
        {/* Left 2 Columns: Formulas, Key points, Examples, Tips */}
        <div className="lg:col-span-2 space-y-6">
          {/* Interactive Classroom HTML Link Card if available */}
          {point.htmlUrl && (
            <div className="bg-gradient-to-br from-indigo-900 to-blue-900 text-white rounded-xl p-5 shadow-md relative overflow-hidden flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div className="space-y-1 relative z-10">
                <div className="flex items-center gap-2">
                  <span className="p-1.5 rounded-lg bg-white/20 text-white">
                    <MonitorPlay className="w-5 h-5 text-amber-300" />
                  </span>
                  <span className="font-bold text-base">互动课堂 · 专项小练习</span>
                  <span className="px-2 py-0.5 rounded-full bg-amber-400 text-slate-950 text-xs font-extrabold">
                    交互式课件
                  </span>
                </div>
                <p className="text-xs text-blue-100/90 leading-relaxed max-w-xl">
                  包含核心概念解析、即时参数代入计算例题与 k、b 属性匹配挑战小游戏！
                </p>
              </div>

              <div className="flex items-center gap-2 w-full sm:w-auto shrink-0 relative z-10">
                <button
                  id="open-interactive-lesson-modal-btn"
                  onClick={() => setShowInteractiveModal(true)}
                  className="flex-1 sm:flex-none inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-xs shadow-md transition-all active:scale-95"
                >
                  <MonitorPlay className="w-4 h-4" />
                  <span>立即进入互动课堂</span>
                </button>
              </div>
            </div>
          )}

          {/* Formula Callout Block */}
          {point.formula && (
            <div className="bg-gradient-to-r from-blue-50/80 via-indigo-50/60 to-purple-50/80 border border-blue-200/80 rounded-xl p-5 shadow-2xs">
              <div className="flex items-center justify-between mb-2.5">
                <span className="text-xs font-bold uppercase tracking-wider text-blue-700 flex items-center gap-1.5">
                  <Sparkles className="w-4 h-4 text-blue-600" />
                  核心公式与代数模型
                </span>
                <span className="text-[11px] text-blue-600/80">必背提分公式</span>
              </div>
              <div className="bg-white/90 border border-blue-100 rounded-lg p-4 font-mono text-base sm:text-lg font-bold text-slate-900 tracking-wide overflow-x-auto shadow-2xs text-center">
                {point.formula}
              </div>
            </div>
          )}

          {/* Key Points Bullet List */}
          {point.keyPoints && point.keyPoints.length > 0 && (
            <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-2xs">
              <h2 className="text-base font-bold text-slate-900 mb-4 flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-indigo-600" />
                <span>考点核心要点梳理</span>
              </h2>
              <ul className="space-y-3">
                {point.keyPoints.map((kp, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-slate-700 text-sm leading-relaxed">
                    <span className="flex-shrink-0 w-5 h-5 rounded-full bg-indigo-50 text-indigo-700 font-bold text-xs flex items-center justify-center mt-0.5 border border-indigo-100">
                      {idx + 1}
                    </span>
                    <span>{kp}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Example Problem & Solution */}
          {point.example && (
            <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-2xs">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
                  <FileSpreadsheet className="w-4 h-4 text-blue-600" />
                  <span>经典例题与解题剖析</span>
                </h2>
                <span className="text-xs bg-slate-100 text-slate-600 px-2 py-0.5 rounded font-medium">
                  中考典例
                </span>
              </div>

              <div className="space-y-4 text-sm">
                <div className="p-3.5 bg-slate-50 border-l-4 border-blue-500 rounded-r-lg">
                  <div className="text-xs font-semibold text-slate-700 mb-1">【题目】</div>
                  <div className="text-slate-900 font-medium">{point.example.question}</div>
                </div>

                <div className="p-3.5 bg-amber-50/60 border-l-4 border-amber-400 rounded-r-lg">
                  <div className="text-xs font-semibold text-amber-800 mb-1">【思路剖析】</div>
                  <div className="text-amber-950 leading-relaxed">{point.example.analysis}</div>
                </div>

                <div className="p-3.5 bg-emerald-50/60 border-l-4 border-emerald-500 rounded-r-lg">
                  <div className="text-xs font-semibold text-emerald-800 mb-1">【规范解答】</div>
                  <div className="text-emerald-950 font-medium leading-relaxed">
                    {point.example.solution}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Tips / Pitfalls Box */}
          {point.tips && (
            <div className="bg-gradient-to-br from-amber-50 to-orange-50 border border-amber-200/80 rounded-xl p-5 shadow-2xs">
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-lg bg-amber-100 text-amber-700 flex items-center justify-center shrink-0 mt-0.5">
                  <Lightbulb className="w-5 h-5" />
                </div>
                <div className="space-y-1">
                  <h3 className="font-bold text-sm text-amber-900">记忆口诀与易错避坑</h3>
                  <p className="text-sm text-amber-800 leading-relaxed font-medium">
                    {point.tips}
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Interactive Self-Check Widget */}
          <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-2xs">
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
                <HelpCircle className="w-4 h-4 text-violet-600" />
                <span>知识点自我检测</span>
              </h2>
              <button
                id="toggle-self-check-btn"
                onClick={() => setShowSelfCheck(!showSelfCheck)}
                className="text-xs text-blue-600 hover:text-blue-700 font-semibold px-2.5 py-1 rounded bg-blue-50 hover:bg-blue-100 transition-colors"
              >
                {showSelfCheck ? '隐藏参考答案' : '点击自测并揭晓答案'}
              </button>
            </div>

            <div className="p-4 rounded-lg bg-slate-50 border border-slate-200">
              <div className="text-sm text-slate-800 font-medium">
                自测思考：你能不看答案完整复述 <strong>“{point.title}”</strong> 的定义、核心应用条件以及在解题中最容易犯的错误吗？
              </div>

              {showSelfCheck && (
                <div className="mt-4 pt-4 border-t border-slate-200 text-sm space-y-2 animate-fadeIn">
                  <div className="text-xs font-bold text-emerald-700">【核心结论回顾】</div>
                  <div className="text-slate-700">{point.content}</div>
                  {point.formula && (
                    <div className="font-mono text-xs bg-emerald-50 text-emerald-800 p-2 rounded">
                      核心公式：{point.formula}
                    </div>
                  )}
                  <div className="flex justify-end pt-2">
                    <button
                      onClick={() => handleStatusChange('mastered')}
                      className="inline-flex items-center gap-1 px-3 py-1 bg-emerald-600 text-white rounded text-xs font-semibold hover:bg-emerald-700 transition-colors"
                    >
                      <Check className="w-3.5 h-3.5" />
                      复述正确，标记为已掌握
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Right 1 Column: Personal Notes & Subcategory Navigation */}
        <div className="space-y-6">
          {/* Notes Card */}
          <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-2xs">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <Edit3 className="w-4 h-4 text-slate-700" />
                <h3 className="font-bold text-sm text-slate-900">我的学习笔记 / 错题心得</h3>
              </div>
              {!isEditingNote && (
                <button
                  onClick={() => setIsEditingNote(true)}
                  className="text-xs text-blue-600 hover:text-blue-700 font-medium"
                >
                  编辑笔记
                </button>
              )}
            </div>

            {isEditingNote ? (
              <div className="space-y-2.5">
                <textarea
                  id="note-textarea"
                  value={noteText}
                  onChange={(e) => setNoteText(e.target.value)}
                  placeholder="记录自己的理解盲点、老师强调的题型、或做错过的题目..."
                  rows={5}
                  className="w-full text-xs sm:text-sm p-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-slate-800 outline-hidden resize-y"
                />
                <div className="flex items-center justify-end gap-2">
                  <button
                    onClick={() => {
                      setNoteText(userProgress?.notes || '');
                      setIsEditingNote(false);
                    }}
                    className="px-2.5 py-1 text-xs text-slate-600 hover:bg-slate-100 rounded"
                  >
                    取消
                  </button>
                  <button
                    id="save-note-btn"
                    onClick={handleSaveNote}
                    className="px-3 py-1 text-xs font-semibold bg-blue-600 text-white rounded hover:bg-blue-700 shadow-2xs"
                  >
                    保存笔记
                  </button>
                </div>
              </div>
            ) : (
              <div
                onClick={() => setIsEditingNote(true)}
                className="p-3 bg-slate-50 border border-dashed border-slate-200 rounded-lg min-h-[90px] text-xs sm:text-sm text-slate-600 cursor-pointer hover:bg-slate-100/70 transition-colors"
              >
                {noteText ? (
                  <p className="whitespace-pre-wrap text-slate-800">{noteText}</p>
                ) : (
                  <span className="text-slate-400 italic">
                    点击此处添加专属学习心得与错题笔记...
                  </span>
                )}
              </div>
            )}
          </div>

          {/* Same Subcategory Quick Navigation List */}
          <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-2xs">
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-bold text-sm text-slate-900">
                本章【{point.subcategory}】全部知识点
              </h3>
              <span className="text-xs text-slate-700">
                共 {sameSubcategoryPoints.length + 1} 个
              </span>
            </div>

            <div className="space-y-1.5 max-h-[380px] overflow-y-auto pr-1">
              {/* Current Point */}
              <div className="p-2.5 rounded-lg bg-blue-50 border border-blue-200 text-xs font-bold text-blue-900 flex items-center justify-between">
                <span className="truncate">▶ {point.title}</span>
                <span className="shrink-0 text-[11px] bg-blue-600 text-white px-1.5 py-0.5 rounded">
                  当前
                </span>
              </div>

              {/* Other sibling points */}
              {sameSubcategoryPoints.map((sibling) => (
                <div
                  key={sibling.id}
                  onClick={() => onSelectPoint(sibling)}
                  className="p-2.5 rounded-lg hover:bg-slate-50 border border-transparent hover:border-slate-200 text-xs text-slate-700 cursor-pointer flex items-center justify-between transition-colors group"
                >
                  <span className="truncate group-hover:text-blue-600 font-medium">
                    {sibling.title}
                  </span>
                  <ChevronRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-blue-600 shrink-0 ml-1" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Interactive Lesson Modal */}
      {showInteractiveModal && point.htmlUrl && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-slate-900/80 backdrop-blur-xs animate-fadeIn">
          <div className="bg-white w-full max-w-4xl h-[92vh] rounded-2xl shadow-2xl flex flex-col overflow-hidden border border-slate-200">
            {/* Modal Header */}
            <div className="px-5 py-3.5 bg-slate-900 text-white flex items-center justify-between shrink-0">
              <div className="flex items-center gap-2">
                <span className="p-1 rounded-md bg-amber-400 text-slate-950 font-bold text-xs">
                  课件
                </span>
                <span className="font-bold text-sm sm:text-base">
                  {point.title} · 独立互动微课堂
                </span>
              </div>
              <div className="flex items-center gap-2">
                <a
                  href={point.htmlUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="p-1.5 rounded-lg text-slate-300 hover:text-white hover:bg-white/10 text-xs inline-flex items-center gap-1 font-medium transition-colors"
                  title="新标签页全屏打开"
                >
                  <Maximize2 className="w-4 h-4" />
                  <span className="hidden sm:inline">新标签页</span>
                </a>
                <button
                  onClick={() => setShowInteractiveModal(false)}
                  className="p-1.5 rounded-lg text-slate-300 hover:text-white hover:bg-white/10 transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Modal Body iframe */}
            <div className="flex-1 bg-slate-50 relative overflow-hidden">
              <iframe
                src={point.htmlUrl}
                title={point.title}
                className="w-full h-full border-0"
                sandbox="allow-scripts allow-same-origin allow-forms"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
