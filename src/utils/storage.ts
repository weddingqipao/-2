import { UserProgressMap, UserProgress, KnowledgePoint } from '../types';

const STORAGE_KEY = 'math_learning_user_progress_v1';
const SETTINGS_KEY = 'math_learning_settings_v1';

export function loadUserProgress(): UserProgressMap {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    return JSON.parse(raw);
  } catch (e) {
    console.error('Failed to load user progress:', e);
    return {};
  }
}

export function saveUserProgress(progress: UserProgressMap): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch (e) {
    console.error('Failed to save user progress:', e);
  }
}

export function updateKnowledgeStatus(
  knowledgeId: string,
  updates: Partial<UserProgress>
): UserProgressMap {
  const current = loadUserProgress();
  const existing = current[knowledgeId] || {
    status: 'unlearned',
    isFavorite: false,
    notes: '',
    reviewCount: 0
  };

  const updated: UserProgress = {
    ...existing,
    ...updates,
    lastStudiedAt: Date.now()
  };

  current[knowledgeId] = updated;
  saveUserProgress(current);
  return { ...current };
}

export function calculateStats(allPoints: KnowledgePoint[], progressMap: UserProgressMap) {
  const total = allPoints.length;
  let mastered = 0;
  let learning = 0;
  let favorites = 0;
  let withNotes = 0;

  const categoryStats: Record<
    string,
    { total: number; mastered: number; learning: number; unlearned: number }
  > = {
    '数与代数': { total: 0, mastered: 0, learning: 0, unlearned: 0 },
    '图形与几何': { total: 0, mastered: 0, learning: 0, unlearned: 0 },
    '统计与概率': { total: 0, mastered: 0, learning: 0, unlearned: 0 },
    '综合与实践': { total: 0, mastered: 0, learning: 0, unlearned: 0 }
  };

  allPoints.forEach((pt) => {
    const p = progressMap[pt.id];
    const status = p?.status || 'unlearned';

    if (categoryStats[pt.category]) {
      categoryStats[pt.category].total += 1;
      if (status === 'mastered') categoryStats[pt.category].mastered += 1;
      else if (status === 'learning') categoryStats[pt.category].learning += 1;
      else categoryStats[pt.category].unlearned += 1;
    }

    if (status === 'mastered') mastered++;
    else if (status === 'learning') learning++;

    if (p?.isFavorite) favorites++;
    if (p?.notes && p.notes.trim().length > 0) withNotes++;
  });

  const unlearned = total - mastered - learning;
  const masteryPercentage = total > 0 ? Math.round((mastered / total) * 100) : 0;

  return {
    total,
    mastered,
    learning,
    unlearned,
    favorites,
    withNotes,
    masteryPercentage,
    categoryStats
  };
}
