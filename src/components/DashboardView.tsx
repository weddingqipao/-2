import React, { useMemo } from 'react';
import {
  Search,
  X,
  Filter,
  CheckCircle2,
  Clock,
  Circle,
  Bookmark,
  Sparkles,
  ArrowUpDown,
  BookOpen,
  Download,
  Layers,
  ChevronRight,
  Calculator,
  Shapes,
  BarChart3,
  Flame,
  LayoutGrid,
  List
} from 'lucide-react';
import confetti from 'canvas-confetti';
import {
  KnowledgePoint,
  MainCategory,
  StudyStatus,
  UserProgressMap,
  FilterState
} from '../types';
import { MAIN_CATEGORIES, GRADES } from '../data/mathKnowledgeData';

interface DashboardViewProps {
  allPoints: KnowledgePoint[];
  progressMap: UserProgressMap;
  filters: FilterState;
  onUpdateFilters: (updates: Partial<FilterState>) => void;
  onSelectPoint: (point: KnowledgePoint) => void;
  onUpdateStatus: (id: string, updates: { status?: StudyStatus; isFavorite?: boolean }) => void;
  onOpenExport: () => void;
  onOpenFlashcard: () => void;
  onOpenQuiz: () => void;
}

export const DashboardView: React.FC<DashboardViewProps> = ({
  allPoints,
  progressMap,
  filters,
  onUpdateFilters,
  onSelectPoint,
  onUpdateStatus,
  onOpenExport,
  onOpenFlashcard,
  onOpenQuiz
}) => {
  const [viewLayout, setViewLayout] = React.useState<'grid' | 'list'>('grid');

  // Derive unique subcategories based on the current selected main category
  const availableSubcategories = useMemo(() => {
    let pts = allPoints;
    if (filters.category !== '全部') {
      pts = pts.filter((p) => p.category === filters.category);
    }
    const set = new Set(pts.map((p) => p.subcategory));
    return ['全部子分类', ...Array.from(set)];
  }, [allPoints, filters.category]);

  // Filter and sort points
  const filteredPoints = useMemo(() => {
    return allPoints.filter((pt) => {
      // 1. Search Query
      if (filters.searchQuery.trim()) {
        const q = filters.searchQuery.toLowerCase().trim();
        const matchTitle = pt.title.toLowerCase().includes(q);
        const matchContent = pt.content.toLowerCase().includes(q);
        const matchSubcat = pt.subcategory.toLowerCase().includes(q);
        const matchFormula = pt.formula ? pt.formula.toLowerCase().includes(q) : false;
        const matchGrade = pt.grade.toLowerCase().includes(q);
        const matchTags = pt.tags?.some((t) => t.toLowerCase().includes(q));

        if (!matchTitle && !matchContent && !matchSubcat && !matchFormula && !matchGrade && !matchTags) {
          return false;
        }
      }

      // 2. Category Filter
      if (filters.category !== '全部' && pt.category !== filters.category) {
        return false;
      }

      // 3. Subcategory Filter
      if (
        filters.subcategory &&
        filters.subcategory !== '全部子分类' &&
        pt.subcategory !== filters.subcategory
      ) {
        return false;
      }

      // 4. Grade Filter
      if (filters.grade !== '全部' && pt.grade !== filters.grade) {
        return false;
      }

      // 5. Status Filter
      const userProg = progressMap[pt.id];
      const status = userProg?.status || 'unlearned';
      const isFav = !!userProg?.isFavorite;

      if (filters.status === 'favorite') {
        if (!isFav) return false;
      } else if (filters.status !== '全部') {
        if (status !== filters.status) return false;
      }

      return true;
    }).sort((a, b) => {
      if (filters.sortBy === 'difficulty') {
        return (b.difficulty || 1) - (a.difficulty || 1);
      }
      if (filters.sortBy === 'grade') {
        return a.grade.localeCompare(b.grade, 'zh-CN');
      }
      if (filters.sortBy === 'status') {
        const sA = progressMap[a.id]?.status || 'unlearned';
        const sB = progressMap[b.id]?.status || 'unlearned';
        const weight: Record<string, number> = { mastered: 3, learning: 2, unlearned: 1 };
        return (weight[sB] || 0) - (weight[sA] || 0);
      }
      return 0; // default order
    });
  }, [allPoints, filters, progressMap]);

  // Overall Statistics
  const totalCount = allPoints.length;
  const masteredCount = useMemo(
    () => allPoints.filter((p) => progressMap[p.id]?.status === 'mastered').length,
    [allPoints, progressMap]
  );
  const learningCount = useMemo(
    () => allPoints.filter((p) => progressMap[p.id]?.status === 'learning').length,
    [allPoints, progressMap]
  );
  const favoriteCount = useMemo(
    () => allPoints.filter((p) => progressMap[p.id]?.isFavorite).length,
    [allPoints, progressMap]
  );
  const masteryPercentage = totalCount > 0 ? Math.round((masteredCount / totalCount) * 100) : 0;

  const handleQuickStatusToggle = (e: React.MouseEvent, id: string, nextStatus: StudyStatus) => {
    e.stopPropagation();
    onUpdateStatus(id, { status: nextStatus });
    if (nextStatus === 'mastered') {
      confetti({
        particleCount: 40,
        spread: 40,
        origin: { y: 0.8 }
      });
    }
  };

  const handleQuickFavToggle = (e: React.MouseEvent, id: string, currentFav: boolean) => {
    e.stopPropagation();
    onUpdateStatus(id, { isFavorite: !currentFav });
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 animate-fadeIn">
      {/* 1. Header Overview Stats Dashboard */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {/* Total Points & Mastery Progress */}
        <div className="bg-gradient-to-br from-blue-600 to-indigo-700 text-white rounded-2xl p-5 shadow-lg shadow-blue-500/15 flex items-center justify-between relative overflow-hidden">
          <div className="space-y-1 relative z-10">
            <span className="text-xs font-semibold uppercase tracking-wider text-blue-100">
              全科总知识考点
            </span>
            <div className="flex items-baseline gap-2">
              <span className="text-3xl font-extrabold tracking-tight">{totalCount}</span>
              <span className="text-xs text-blue-100">个考点全覆盖</span>
            </div>
            <div className="text-xs text-blue-100/90 pt-1">
              涵盖七/八/九年级及拓展定理
            </div>
          </div>
          <div className="w-14 h-14 rounded-2xl bg-white/15 backdrop-blur-md flex items-center justify-center text-white shrink-0">
            <BookOpen className="w-7 h-7" />
          </div>
        </div>

        {/* Mastered Card */}
        <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-2xs flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-xs font-semibold text-slate-700">已熟练掌握</span>
            <div className="flex items-baseline gap-2">
              <span className="text-3xl font-extrabold text-emerald-600 tracking-tight">
                {masteredCount}
              </span>
              <span className="text-xs text-slate-700">/ {totalCount}</span>
            </div>
            <div className="flex items-center gap-1.5 text-xs text-emerald-700 font-semibold pt-1">
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>总体掌握率 {masteryPercentage}%</span>
            </div>
          </div>
          <div className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
            <CheckCircle2 className="w-6 h-6" />
          </div>
        </div>

        {/* In Learning Card */}
        <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-2xs flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-xs font-semibold text-slate-700">正在复习 / 巩固中</span>
            <div className="flex items-baseline gap-2">
              <span className="text-3xl font-extrabold text-amber-600 tracking-tight">
                {learningCount}
              </span>
              <span className="text-xs text-slate-700">个待自测</span>
            </div>
            <div className="text-xs text-slate-700 pt-1">
              建议结合例题强化掌握
            </div>
          </div>
          <div className="w-12 h-12 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center shrink-0">
            <Clock className="w-6 h-6" />
          </div>
        </div>

        {/* Quick Tools & Favorites */}
        <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-2xs flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-700">重点收藏 & 学习工具</span>
            <span className="text-xs font-bold px-2 py-0.5 rounded-full bg-amber-100 text-amber-800">
              ⭐ {favoriteCount} 收藏
            </span>
          </div>

          <div className="grid grid-cols-2 gap-2 mt-2">
            <button
              id="dash-flashcard-cta"
              onClick={onOpenFlashcard}
              className="flex items-center justify-center gap-1 py-2 px-2 bg-slate-50 hover:bg-amber-50 hover:text-amber-700 border border-slate-200 hover:border-amber-300 rounded-lg text-xs font-semibold transition-all text-slate-700"
            >
              <Layers className="w-3.5 h-3.5 text-amber-500" />
              <span>抽卡速记</span>
            </button>

            <button
              id="dash-quiz-cta"
              onClick={onOpenQuiz}
              className="flex items-center justify-center gap-1 py-2 px-2 bg-slate-50 hover:bg-violet-50 hover:text-violet-700 border border-slate-200 hover:border-violet-300 rounded-lg text-xs font-semibold transition-all text-slate-700"
            >
              <Sparkles className="w-3.5 h-3.5 text-violet-500" />
              <span>随堂测验</span>
            </button>
          </div>
        </div>
      </div>

      {/* 2. Search and Multi-Dimensional Filter Bar */}
      <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-2xs mb-8 space-y-4">
        {/* Row 1: Search input + Category Tabs */}
        <div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-3">
          {/* Keyword Search Input */}
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              id="search-input"
              type="text"
              value={filters.searchQuery}
              onChange={(e) => onUpdateFilters({ searchQuery: e.target.value })}
              placeholder="搜索知识点名称、概念定义、公式、定理、年级或易错点..."
              className="w-full pl-10 pr-9 py-2.5 bg-slate-50 hover:bg-slate-100/70 focus:bg-white border border-slate-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 rounded-xl text-sm text-slate-900 placeholder:text-slate-400 transition-all outline-hidden"
            />
            {filters.searchQuery && (
              <button
                onClick={() => onUpdateFilters({ searchQuery: '' })}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 p-0.5 rounded-full hover:bg-slate-200"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* Big Category Tabs */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 lg:pb-0 scrollbar-none">
            <button
              id="tab-cat-all"
              onClick={() => onUpdateFilters({ category: '全部', subcategory: '全部子分类' })}
              className={`px-3 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
                filters.category === '全部'
                  ? 'bg-slate-900 text-white shadow-xs'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              全部板块 ({totalCount})
            </button>

            {MAIN_CATEGORIES.map((cat) => {
              const count = allPoints.filter((p) => p.category === cat.name).length;
              const isSelected = filters.category === cat.name;

              return (
                <button
                  key={cat.name}
                  id={`tab-cat-${cat.name}`}
                  onClick={() =>
                    onUpdateFilters({
                      category: cat.name,
                      subcategory: '全部子分类'
                    })
                  }
                  className={`px-3 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all flex items-center gap-1.5 ${
                    isSelected
                      ? 'bg-blue-600 text-white shadow-xs'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  <span>{cat.name}</span>
                  <span className={`text-[11px] px-1.5 py-0.2 rounded-full ${isSelected ? 'bg-white/20 text-white' : 'bg-slate-200 text-slate-600'}`}>
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Row 2: Subcategory pills, Grade filter, Status filter, Sort & View Mode */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-slate-100">
          <div className="flex flex-wrap items-center gap-2">
            {/* Subcategory dropdown / chips */}
            {availableSubcategories.length > 2 && (
              <div className="flex items-center gap-1.5">
                <span className="text-xs text-slate-700 font-medium">章节分类:</span>
                <select
                  id="filter-subcategory-select"
                  value={filters.subcategory || '全部子分类'}
                  onChange={(e) => onUpdateFilters({ subcategory: e.target.value })}
                  className="bg-slate-50 border border-slate-200 text-slate-800 text-xs rounded-lg px-2.5 py-1.5 font-medium focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-hidden"
                >
                  {availableSubcategories.map((sub) => (
                    <option key={sub} value={sub}>
                      {sub}
                    </option>
                  ))}
                </select>
              </div>
            )}

            {/* Grade Filter */}
            <div className="flex items-center gap-1.5">
              <span className="text-xs text-slate-700 font-medium">年级册次:</span>
              <select
                id="filter-grade-select"
                value={filters.grade}
                onChange={(e) => onUpdateFilters({ grade: e.target.value })}
                className="bg-slate-50 border border-slate-200 text-slate-800 text-xs rounded-lg px-2.5 py-1.5 font-medium focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-hidden"
              >
                {GRADES.map((g) => (
                  <option key={g} value={g}>
                    {g}
                  </option>
                ))}
              </select>
            </div>

            {/* Study Status Filter */}
            <div className="flex items-center gap-1 bg-slate-100 p-0.5 rounded-lg border border-slate-200">
              <button
                onClick={() => onUpdateFilters({ status: '全部' })}
                className={`px-2 py-1 rounded text-xs font-medium transition-colors ${
                  filters.status === '全部' ? 'bg-white text-slate-900 shadow-2xs font-semibold' : 'text-slate-600'
                }`}
              >
                全部
              </button>
              <button
                onClick={() => onUpdateFilters({ status: 'mastered' })}
                className={`px-2 py-1 rounded text-xs font-medium transition-colors ${
                  filters.status === 'mastered' ? 'bg-emerald-600 text-white shadow-2xs font-semibold' : 'text-slate-600'
                }`}
              >
                已掌握
              </button>
              <button
                onClick={() => onUpdateFilters({ status: 'learning' })}
                className={`px-2 py-1 rounded text-xs font-medium transition-colors ${
                  filters.status === 'learning' ? 'bg-amber-500 text-white shadow-2xs font-semibold' : 'text-slate-600'
                }`}
              >
                学习中
              </button>
              <button
                onClick={() => onUpdateFilters({ status: 'unlearned' })}
                className={`px-2 py-1 rounded text-xs font-medium transition-colors ${
                  filters.status === 'unlearned' ? 'bg-slate-700 text-white shadow-2xs font-semibold' : 'text-slate-600'
                }`}
              >
                未学习
              </button>
              <button
                onClick={() => onUpdateFilters({ status: 'favorite' })}
                className={`px-2 py-1 rounded text-xs font-medium transition-colors ${
                  filters.status === 'favorite' ? 'bg-amber-400 text-amber-950 shadow-2xs font-semibold' : 'text-slate-600'
                }`}
              >
                ⭐ 收藏
              </button>
            </div>
          </div>

          {/* Right Controls: Sort & Layout & Export */}
          <div className="flex items-center gap-2">
            {/* Sort Selector */}
            <div className="flex items-center gap-1 text-xs text-slate-700">
              <ArrowUpDown className="w-3.5 h-3.5 text-slate-400" />
              <select
                id="sort-select"
                value={filters.sortBy}
                onChange={(e) => onUpdateFilters({ sortBy: e.target.value as any })}
                className="bg-transparent border-0 text-slate-700 text-xs font-semibold py-1 pr-4 focus:ring-0 cursor-pointer"
              >
                <option value="default">默认章节排序</option>
                <option value="difficulty">按难度星级排序</option>
                <option value="status">按掌握状态排序</option>
                <option value="grade">按年级排序</option>
              </select>
            </div>

            {/* Layout Toggle */}
            <div className="hidden sm:flex items-center bg-slate-100 p-0.5 rounded-lg border border-slate-200">
              <button
                onClick={() => setViewLayout('grid')}
                className={`p-1.5 rounded transition-colors ${viewLayout === 'grid' ? 'bg-white shadow-2xs text-blue-600' : 'text-slate-400 hover:text-slate-600'}`}
                title="网格视图"
              >
                <LayoutGrid className="w-3.5 h-3.5" />
              </button>
              <button
                onClick={() => setViewLayout('list')}
                className={`p-1.5 rounded transition-colors ${viewLayout === 'list' ? 'bg-white shadow-2xs text-blue-600' : 'text-slate-400 hover:text-slate-600'}`}
                title="列表视图"
              >
                <List className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Quick Export for Filtered */}
            <button
              id="dash-export-filtered-btn"
              onClick={onOpenExport}
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-slate-200 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition-colors shadow-2xs"
              title="导出当前筛选或全部学习进度表"
            >
              <Download className="w-3.5 h-3.5 text-blue-600" />
              <span className="hidden sm:inline">导出进度表</span>
            </button>
          </div>
        </div>
      </div>

      {/* 3. Filter Result Stats and Active Filter Chips */}
      <div className="flex items-center justify-between text-xs text-slate-700 mb-4 px-1">
        <div>
          找到 <strong className="text-slate-900 font-bold">{filteredPoints.length}</strong> 个知识点
          {filteredPoints.length !== allPoints.length && (
            <span className="ml-1 text-slate-400">
              (已筛选出 {filteredPoints.length} / {allPoints.length})
            </span>
          )}
        </div>

        {(filters.searchQuery ||
          filters.category !== '全部' ||
          (filters.subcategory && filters.subcategory !== '全部子分类') ||
          filters.grade !== '全部' ||
          filters.status !== '全部') && (
          <button
            id="clear-all-filters-btn"
            onClick={() =>
              onUpdateFilters({
                searchQuery: '',
                category: '全部',
                subcategory: '全部子分类',
                grade: '全部',
                status: '全部'
              })
            }
            className="text-xs text-blue-600 hover:text-blue-700 font-medium hover:underline flex items-center gap-1"
          >
            <X className="w-3.5 h-3.5" /> 清除所有筛选条件
          </button>
        )}
      </div>

      {/* 4. Knowledge Point Cards Grid / List */}
      {filteredPoints.length > 0 ? (
        <div
          className={
            viewLayout === 'grid'
              ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4'
              : 'space-y-3'
          }
        >
          {filteredPoints.map((pt) => {
            const prog = progressMap[pt.id];
            const status = prog?.status || 'unlearned';
            const isFav = !!prog?.isFavorite;

            return (
              <div
                key={pt.id}
                id={`knowledge-card-${pt.id}`}
                onClick={() => onSelectPoint(pt)}
                className="group bg-white hover:bg-slate-50/80 border border-slate-200/90 hover:border-blue-400/80 rounded-xl p-5 shadow-2xs hover:shadow-md transition-all duration-200 flex flex-col justify-between cursor-pointer relative"
              >
                <div>
                  {/* Card Header: Category badge, Grade, Favorite & Difficulty */}
                  <div className="flex items-center justify-between gap-2 mb-2.5">
                    <div className="flex items-center gap-1.5 flex-wrap">
                      <span className="px-2 py-0.5 rounded text-[11px] font-semibold bg-slate-100 text-slate-700">
                        {pt.subcategory}
                      </span>
                      <span className="px-2 py-0.5 rounded text-[11px] text-slate-700 bg-slate-50 border border-slate-100">
                        {pt.grade}
                      </span>
                    </div>

                    <div className="flex items-center gap-1.5">
                      <button
                        onClick={(e) => handleQuickFavToggle(e, pt.id, isFav)}
                        className="p-1 text-slate-300 hover:text-amber-400 transition-colors"
                        title={isFav ? '取消收藏' : '收藏此知识点'}
                      >
                        <Bookmark
                          className={`w-4 h-4 ${isFav ? 'fill-amber-400 text-amber-400' : ''}`}
                        />
                      </button>
                    </div>
                  </div>

                  {/* Title */}
                  <h3 className="text-base font-bold text-slate-900 group-hover:text-blue-600 transition-colors line-clamp-1 mb-2">
                    {pt.title}
                  </h3>

                  {/* Content snippet */}
                  <p className="text-xs sm:text-sm text-slate-600 line-clamp-2 leading-relaxed mb-3">
                    {pt.content}
                  </p>

                  {/* Formula snippet if exists */}
                  {pt.formula && (
                    <div className="p-2 rounded bg-blue-50/60 border border-blue-100 font-mono text-xs text-blue-900 font-semibold mb-3 truncate">
                      公式: {pt.formula}
                    </div>
                  )}
                </div>

                {/* Card Footer: Status Pills & Detail Arrow */}
                <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
                  {/* Status Toggle buttons */}
                  <div
                    className="flex items-center gap-1 bg-slate-100 p-0.5 rounded-lg text-[11px]"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <button
                      onClick={(e) => handleQuickStatusToggle(e, pt.id, 'unlearned')}
                      className={`px-2 py-0.5 rounded font-medium transition-colors ${
                        status === 'unlearned'
                          ? 'bg-white text-slate-800 shadow-2xs font-semibold'
                          : 'text-slate-700 hover:text-slate-800'
                      }`}
                      title="标记为未学习"
                    >
                      未学
                    </button>
                    <button
                      onClick={(e) => handleQuickStatusToggle(e, pt.id, 'learning')}
                      className={`px-2 py-0.5 rounded font-medium transition-colors ${
                        status === 'learning'
                          ? 'bg-amber-500 text-white shadow-2xs font-bold'
                          : 'text-slate-700 hover:text-slate-800'
                      }`}
                      title="标记为学习中"
                    >
                      学习中
                    </button>
                    <button
                      onClick={(e) => handleQuickStatusToggle(e, pt.id, 'mastered')}
                      className={`px-2 py-0.5 rounded font-medium transition-colors ${
                        status === 'mastered'
                          ? 'bg-emerald-600 text-white shadow-2xs font-bold'
                          : 'text-slate-700 hover:text-slate-800'
                      }`}
                      title="标记为已掌握"
                    >
                      已掌握
                    </button>
                  </div>

                  {/* Open Detail view CTA */}
                  <div className="flex items-center text-xs font-semibold text-blue-600 group-hover:translate-x-0.5 transition-transform">
                    <span>详情</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        /* Empty State */
        <div className="text-center py-16 bg-white rounded-2xl border border-slate-200 p-8 space-y-4">
          <div className="w-14 h-14 rounded-2xl bg-slate-100 text-slate-400 flex items-center justify-center mx-auto">
            <Search className="w-6 h-6" />
          </div>
          <div className="space-y-1">
            <h3 className="text-base font-bold text-slate-900">未找到匹配的知识点</h3>
            <p className="text-xs text-slate-700 max-w-md mx-auto">
              尝试更换关键词、重置年级或清除当前的分类筛选条件
            </p>
          </div>
          <button
            onClick={() =>
              onUpdateFilters({
                searchQuery: '',
                category: '全部',
                subcategory: '全部子分类',
                grade: '全部',
                status: '全部'
              })
            }
            className="px-4 py-2 rounded-xl bg-blue-600 text-white text-xs font-semibold hover:bg-blue-700 transition-colors shadow-2xs"
          >
            重置全部筛选条件
          </button>
        </div>
      )}
    </div>
  );
};
