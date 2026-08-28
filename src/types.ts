export type MainCategory = '数与代数' | '图形与几何' | '统计与概率' | '综合与实践';

export type StudyStatus = 'unlearned' | 'learning' | 'mastered';

export interface KnowledgePoint {
  id: string;
  category: MainCategory;
  subcategory: string;
  title: string;
  content: string;
  grade: string;
  // Rich learning extensions
  formula?: string;
  keyPoints?: string[];
  example?: {
    question: string;
    analysis: string;
    solution: string;
  };
  tips?: string; // 记忆口诀 / 易错警示
  difficulty?: 1 | 2 | 3 | 4 | 5; // 难度等级
  tags?: string[];
  htmlUrl?: string; // 关联的独立互动 HTML 课件路径
}

export interface UserProgress {
  status: StudyStatus;
  isFavorite: boolean;
  notes?: string;
  lastStudiedAt?: number;
  reviewCount?: number;
}

export interface UserProgressMap {
  [knowledgeId: string]: UserProgress;
}

export interface FilterState {
  searchQuery: string;
  category: '全部' | MainCategory;
  subcategory: string;
  grade: string;
  status: '全部' | StudyStatus | 'favorite';
  sortBy: 'default' | 'grade' | 'status' | 'difficulty';
}

export type ActiveView = 'dashboard' | 'detail' | 'flashcard' | 'quiz';
