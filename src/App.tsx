import React, { useState, useEffect, useMemo } from 'react';
import {
  KnowledgePoint,
  ActiveView,
  FilterState,
  UserProgressMap,
  MainCategory,
  StudyStatus
} from './types';
import { RAW_MATH_DATA } from './data/mathKnowledgeData';
import {
  loadUserProgress,
  updateKnowledgeStatus,
  calculateStats
} from './utils/storage';
import { Navbar } from './components/Navbar';
import { DashboardView } from './components/DashboardView';
import { DetailView } from './components/DetailView';
import { CategoryBottomNav } from './components/CategoryBottomNav';
import { ExportModal } from './components/ExportModal';
import { FlashcardModal } from './components/FlashcardModal';
import { QuizModal } from './components/QuizModal';

export default function App() {
  const [activeView, setActiveView] = useState<ActiveView>('dashboard');
  const [selectedPointId, setSelectedPointId] = useState<string>(RAW_MATH_DATA[0].id);
  const [userProgressMap, setUserProgressMap] = useState<UserProgressMap>({});
  const [isExportModalOpen, setIsExportModalOpen] = useState<boolean>(false);
  const [isFlashcardModalOpen, setIsFlashcardModalOpen] = useState<boolean>(false);
  const [isQuizModalOpen, setIsQuizModalOpen] = useState<boolean>(false);

  // Global Filter State
  const [filters, setFilters] = useState<FilterState>({
    searchQuery: '',
    category: '全部',
    subcategory: '全部子分类',
    grade: '全部',
    status: '全部',
    sortBy: 'default'
  });

  // Load progress from local storage on mount
  useEffect(() => {
    const loaded = loadUserProgress();
    setUserProgressMap(loaded);
  }, []);

  const handleUpdateStatus = (
    id: string,
    updates: { status?: StudyStatus; isFavorite?: boolean; notes?: string }
  ) => {
    const newMap = updateKnowledgeStatus(id, updates);
    setUserProgressMap(newMap);
  };

  const handleSelectPoint = (point: KnowledgePoint) => {
    setSelectedPointId(point.id);
    setActiveView('detail');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBackToDashboard = () => {
    setActiveView('dashboard');
  };

  const handleUpdateFilters = (updates: Partial<FilterState>) => {
    setFilters((prev) => ({ ...prev, ...updates }));
    if (activeView !== 'dashboard') {
      setActiveView('dashboard');
    }
  };

  const handleBottomCategorySelect = (cat: '全部' | MainCategory) => {
    setFilters((prev) => ({
      ...prev,
      category: cat,
      subcategory: '全部子分类'
    }));
    setActiveView('dashboard');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Selected knowledge point for Detail View
  const selectedPoint = useMemo(() => {
    return (
      RAW_MATH_DATA.find((p) => p.id === selectedPointId) || RAW_MATH_DATA[0]
    );
  }, [selectedPointId]);

  // Overall & Category Stats
  const stats = useMemo(() => {
    return calculateStats(RAW_MATH_DATA, userProgressMap);
  }, [userProgressMap]);

  // Filtered points for Export or Flashcards
  const currentFilteredPoints = useMemo(() => {
    return RAW_MATH_DATA.filter((pt) => {
      if (filters.category !== '全部' && pt.category !== filters.category) return false;
      if (
        filters.subcategory &&
        filters.subcategory !== '全部子分类' &&
        pt.subcategory !== filters.subcategory
      )
        return false;
      if (filters.grade !== '全部' && pt.grade !== filters.grade) return false;
      if (filters.status === 'favorite' && !userProgressMap[pt.id]?.isFavorite) return false;
      if (
        filters.status !== '全部' &&
        filters.status !== 'favorite' &&
        (userProgressMap[pt.id]?.status || 'unlearned') !== filters.status
      )
        return false;
      return true;
    });
  }, [filters, userProgressMap]);

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col selection:bg-blue-500 selection:text-white">
      {/* 1. Top Navbar */}
      <Navbar
        activeView={activeView}
        setActiveView={setActiveView}
        selectedPointTitle={selectedPoint?.title}
        masteredCount={stats.mastered}
        totalCount={stats.total}
        onOpenExport={() => setIsExportModalOpen(true)}
        onOpenFlashcard={() => setIsFlashcardModalOpen(true)}
        onOpenQuiz={() => setIsQuizModalOpen(true)}
      />

      {/* 2. Main Views (Dashboard vs. Detail View) */}
      <main className="flex-1">
        {activeView === 'dashboard' ? (
          <DashboardView
            allPoints={RAW_MATH_DATA}
            progressMap={userProgressMap}
            filters={filters}
            onUpdateFilters={handleUpdateFilters}
            onSelectPoint={handleSelectPoint}
            onUpdateStatus={handleUpdateStatus}
            onOpenExport={() => setIsExportModalOpen(true)}
            onOpenFlashcard={() => setIsFlashcardModalOpen(true)}
            onOpenQuiz={() => setIsQuizModalOpen(true)}
          />
        ) : (
          <DetailView
            point={selectedPoint}
            allPoints={RAW_MATH_DATA}
            userProgress={userProgressMap[selectedPoint.id]}
            onUpdateStatus={handleUpdateStatus}
            onBackToDashboard={handleBackToDashboard}
            onSelectPoint={handleSelectPoint}
          />
        )}
      </main>

      {/* 3. Bottom Core Modules Navigation (数与代数, 图形与几何, 统计与概率, 综合与实践) */}
      <CategoryBottomNav
        activeCategory={filters.category}
        onSelectCategory={handleBottomCategorySelect}
        categoryStats={stats.categoryStats}
      />

      {/* 4. Footer */}
      <footer className="bg-slate-950 text-slate-400 text-xs py-6 border-t border-slate-800 text-center">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-2">
          <p>© 初中数学知识点学习 Web 应用 · 考点精解 · 进度追踪 · 随时导出</p>
          <div className="flex items-center gap-4 text-slate-400">
            <span>双视图极简切换</span>
            <span>·</span>
            <span>四大核心知识领域</span>
            <span>·</span>
            <span>本地即时安全持久化</span>
          </div>
        </div>
      </footer>

      {/* 5. Modals */}
      <ExportModal
        isOpen={isExportModalOpen}
        onClose={() => setIsExportModalOpen(false)}
        allPoints={RAW_MATH_DATA}
        filteredPoints={currentFilteredPoints}
        progressMap={userProgressMap}
        onProgressImported={(newMap) => setUserProgressMap(newMap)}
      />

      <FlashcardModal
        isOpen={isFlashcardModalOpen}
        onClose={() => setIsFlashcardModalOpen(false)}
        points={currentFilteredPoints.length > 0 ? currentFilteredPoints : RAW_MATH_DATA}
        progressMap={userProgressMap}
        onUpdateStatus={(id, updates) => handleUpdateStatus(id, updates)}
      />

      <QuizModal
        isOpen={isQuizModalOpen}
        onClose={() => setIsQuizModalOpen(false)}
        points={currentFilteredPoints.length > 0 ? currentFilteredPoints : RAW_MATH_DATA}
        onMarkMastered={(id) => handleUpdateStatus(id, { status: 'mastered' })}
      />
    </div>
  );
}
