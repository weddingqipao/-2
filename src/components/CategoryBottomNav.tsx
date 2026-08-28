import React from 'react';
import { Calculator, Shapes, BarChart3, Sparkles, CheckCircle2, ChevronRight } from 'lucide-react';
import { MainCategory } from '../types';

interface CategoryBottomNavProps {
  activeCategory: '全部' | MainCategory;
  onSelectCategory: (category: '全部' | MainCategory) => void;
  categoryStats: Record<
    string,
    { total: number; mastered: number; learning: number; unlearned: number }
  >;
}

const CATEGORY_CONFIG: {
  name: MainCategory;
  shortDesc: string;
  icon: typeof Calculator;
  theme: {
    activeBorder: string;
    badgeBg: string;
    badgeText: string;
    progressBar: string;
    iconBg: string;
    iconColor: string;
  };
}[] = [
  {
    name: '数与代数',
    shortDesc: '有理数·整式·方程·不等式·实数·分式·根式·函数',
    icon: Calculator,
    theme: {
      activeBorder: 'border-blue-600 ring-2 ring-blue-500/20 bg-blue-50/50',
      badgeBg: 'bg-blue-100',
      badgeText: 'text-blue-700',
      progressBar: 'bg-blue-600',
      iconBg: 'bg-blue-600',
      iconColor: 'text-white'
    }
  },
  {
    name: '图形与几何',
    shortDesc: '直线角·坐标系·三角形·全等·轴对称·勾股·四边形',
    icon: Shapes,
    theme: {
      activeBorder: 'border-emerald-600 ring-2 ring-emerald-500/20 bg-emerald-50/50',
      badgeBg: 'bg-emerald-100',
      badgeText: 'text-emerald-700',
      progressBar: 'bg-emerald-600',
      iconBg: 'bg-emerald-600',
      iconColor: 'text-white'
    }
  },
  {
    name: '统计与概率',
    shortDesc: '普查抽样·总体样本·扇形折线直方图·频数分布',
    icon: BarChart3,
    theme: {
      activeBorder: 'border-amber-600 ring-2 ring-amber-500/20 bg-amber-50/50',
      badgeBg: 'bg-amber-100',
      badgeText: 'text-amber-700',
      progressBar: 'bg-amber-600',
      iconBg: 'bg-amber-600',
      iconColor: 'text-white'
    }
  },
  {
    name: '综合与实践',
    shortDesc: '射影·中线·角平分线·圆幂·托勒密·拓展公式与证明',
    icon: Sparkles,
    theme: {
      activeBorder: 'border-violet-600 ring-2 ring-violet-500/20 bg-violet-50/50',
      badgeBg: 'bg-violet-100',
      badgeText: 'text-violet-700',
      progressBar: 'bg-violet-600',
      iconBg: 'bg-violet-600',
      iconColor: 'text-white'
    }
  }
];

export const CategoryBottomNav: React.FC<CategoryBottomNavProps> = ({
  activeCategory,
  onSelectCategory,
  categoryStats
}) => {
  return (
    <div className="bg-slate-900 text-white pt-8 pb-12 mt-16 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
          <div>
            <div className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-blue-400 animate-pulse"></span>
              <h2 className="text-lg font-bold text-white tracking-tight">初中数学四大核心板块</h2>
            </div>
            <p className="text-xs text-slate-400 mt-1">
              新课标四大核心领域体系全覆盖，点击下方卡片可快速筛选定位板块考点
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              id="bottom-nav-all-btn"
              onClick={() => onSelectCategory('全部')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                activeCategory === '全部'
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
              }`}
            >
              查看全科目全部知识点
            </button>
          </div>
        </div>

        {/* 4 Core Module Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {CATEGORY_CONFIG.map((cat) => {
            const stat = categoryStats[cat.name] || { total: 0, mastered: 0, learning: 0, unlearned: 0 };
            const percent = stat.total > 0 ? Math.round((stat.mastered / stat.total) * 100) : 0;
            const isSelected = activeCategory === cat.name;
            const Icon = cat.icon;

            return (
              <div
                key={cat.name}
                id={`category-card-${cat.name}`}
                onClick={() => onSelectCategory(cat.name)}
                className={`relative group p-4 rounded-xl cursor-pointer transition-all duration-200 border ${
                  isSelected
                    ? 'bg-slate-800/90 border-blue-400 ring-2 ring-blue-400/30'
                    : 'bg-slate-800/50 border-slate-700/80 hover:bg-slate-800 hover:border-slate-600'
                }`}
              >
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-2.5">
                    <div className={`w-9 h-9 rounded-lg flex items-center justify-center ${cat.theme.iconBg} text-white shadow-xs`}>
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="font-bold text-sm text-white group-hover:text-blue-300 transition-colors">
                        {cat.name}
                      </h3>
                      <span className="text-[11px] text-slate-400">
                        {stat.total} 个考点
                      </span>
                    </div>
                  </div>

                  <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${
                    percent === 100 ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30' : 'bg-slate-700 text-slate-300'
                  }`}>
                    {percent}%
                  </span>
                </div>

                <p className="text-xs text-slate-400 mt-2.5 line-clamp-1 leading-relaxed">
                  {cat.shortDesc}
                </p>

                {/* Progress bar */}
                <div className="mt-3.5 pt-3 border-t border-slate-700/60">
                  <div className="flex items-center justify-between text-[11px] text-slate-400 mb-1.5">
                    <span className="flex items-center gap-1">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                      已掌握: <strong className="text-white">{stat.mastered}</strong>
                    </span>
                    <span>学习中: {stat.learning}</span>
                  </div>
                  <div className="w-full bg-slate-700 rounded-full h-1.5 overflow-hidden">
                    <div
                      className={`h-full rounded-full ${cat.theme.progressBar} transition-all duration-500`}
                      style={{ width: `${percent}%` }}
                    />
                  </div>
                </div>

                {/* Active Indicator Arrow */}
                {isSelected && (
                  <div className="mt-2.5 flex items-center justify-end text-xs text-blue-400 font-medium">
                    <span>当前筛选中</span>
                    <ChevronRight className="w-3.5 h-3.5 ml-0.5" />
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
