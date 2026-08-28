import React, { useRef, useState } from 'react';
import {
  X,
  FileSpreadsheet,
  Printer,
  Download,
  Upload,
  CheckCircle2,
  AlertCircle,
  FileText
} from 'lucide-react';
import { KnowledgePoint, UserProgressMap } from '../types';
import {
  exportProgressToCSV,
  openPrintableStudySheet,
  exportBackupJSON
} from '../utils/exportUtils';
import { saveUserProgress } from '../utils/storage';

interface ExportModalProps {
  isOpen: boolean;
  onClose: () => void;
  allPoints: KnowledgePoint[];
  filteredPoints: KnowledgePoint[];
  progressMap: UserProgressMap;
  onProgressImported: (newProgress: UserProgressMap) => void;
}

export const ExportModal: React.FC<ExportModalProps> = ({
  isOpen,
  onClose,
  allPoints,
  filteredPoints,
  progressMap,
  onProgressImported
}) => {
  const [exportScope, setExportScope] = useState<'all' | 'filtered'>('all');
  const [importStatus, setImportStatus] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  if (!isOpen) return null;

  const targetPoints = exportScope === 'all' ? allPoints : filteredPoints;

  const handleExportCSV = () => {
    const filename = `初中数学知识点学习进度表_${exportScope === 'all' ? '全部考点' : '当前筛选'}_${new Date().toISOString().slice(0, 10)}.csv`;
    exportProgressToCSV(targetPoints, progressMap, filename);
  };

  const handlePrintSheet = () => {
    const title = `初中数学知识点复习进度清单 (${exportScope === 'all' ? '全部考点' : '当前筛选考点'})`;
    openPrintableStudySheet(targetPoints, progressMap, title);
  };

  const handleBackupJSON = () => {
    exportBackupJSON(progressMap);
  };

  const handleFileImport = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const parsed = JSON.parse(event.target?.result as string);
        if (typeof parsed === 'object' && parsed !== null) {
          saveUserProgress(parsed);
          onProgressImported(parsed);
          setImportStatus('✅ 学习进度导入成功！');
          setTimeout(() => setImportStatus(null), 3000);
        } else {
          setImportStatus('❌ 导入失败：文件格式不符合要求');
        }
      } catch (err) {
        setImportStatus('❌ 导入失败：无法解析 JSON 数据');
      }
    };
    reader.readAsText(file);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-fadeIn">
      <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-2xl border border-slate-200 relative">
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-slate-100">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
              <Download className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-slate-900">导出学习进度表</h2>
              <p className="text-xs text-slate-700">导出学习数据、表格或打印纸质复习清单</p>
            </div>
          </div>

          <button
            id="close-export-modal-btn"
            onClick={onClose}
            className="text-slate-400 hover:text-slate-600 p-1 rounded-lg hover:bg-slate-100 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scope Selector */}
        <div className="mt-5 bg-slate-50 p-3 rounded-xl border border-slate-200/80">
          <label className="text-xs font-bold text-slate-700 block mb-2">选择导出范围：</label>
          <div className="grid grid-cols-2 gap-2">
            <button
              id="export-scope-all"
              onClick={() => setExportScope('all')}
              className={`flex items-center justify-center gap-1.5 py-2 px-3 rounded-lg text-xs font-semibold border transition-all ${
                exportScope === 'all'
                  ? 'bg-blue-600 text-white border-blue-600 shadow-2xs'
                  : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-100'
              }`}
            >
              <span>全部考点 (共 {allPoints.length} 个)</span>
            </button>

            <button
              id="export-scope-filtered"
              onClick={() => setExportScope('filtered')}
              className={`flex items-center justify-center gap-1.5 py-2 px-3 rounded-lg text-xs font-semibold border transition-all ${
                exportScope === 'filtered'
                  ? 'bg-blue-600 text-white border-blue-600 shadow-2xs'
                  : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-100'
              }`}
            >
              <span>当前筛选结果 ({filteredPoints.length} 个)</span>
            </button>
          </div>
        </div>

        {/* Export Action Options */}
        <div className="space-y-3 mt-4">
          {/* 1. CSV Export */}
          <div
            id="action-export-csv"
            onClick={handleExportCSV}
            className="flex items-start gap-3.5 p-3.5 rounded-xl border border-slate-200 hover:border-emerald-500 hover:bg-emerald-50/40 cursor-pointer transition-all group"
          >
            <div className="w-10 h-10 rounded-lg bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
              <FileSpreadsheet className="w-5 h-5" />
            </div>
            <div className="flex-1">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-bold text-slate-900 group-hover:text-emerald-800">
                  导出 CSV 进度报表 (.csv)
                </h3>
                <span className="text-[11px] font-semibold text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded">
                  推荐
                </span>
              </div>
              <p className="text-xs text-slate-700 mt-1 leading-relaxed">
                包含大分类、子分类、年级、掌握状态、核心公式、笔记及学习时间，Excel / WPS 完美兼容打开。
              </p>
            </div>
          </div>

          {/* 2. Printable Study Sheet */}
          <div
            id="action-export-print"
            onClick={handlePrintSheet}
            className="flex items-start gap-3.5 p-3.5 rounded-xl border border-slate-200 hover:border-blue-500 hover:bg-blue-50/40 cursor-pointer transition-all group"
          >
            <div className="w-10 h-10 rounded-lg bg-blue-100 text-blue-700 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
              <Printer className="w-5 h-5" />
            </div>
            <div className="flex-1">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-bold text-slate-900 group-hover:text-blue-800">
                  生成打印版 / PDF 复习清单
                </h3>
                <span className="text-[11px] font-semibold text-blue-700 bg-blue-100 px-2 py-0.5 rounded">
                  纸质背诵
                </span>
              </div>
              <p className="text-xs text-slate-700 mt-1 leading-relaxed">
                生成排版优雅的表格复习单，自带复习勾选框，可直接调起浏览器打印或保存为 PDF。
              </p>
            </div>
          </div>

          {/* 3. JSON Backup & Import */}
          <div className="p-3.5 rounded-xl border border-slate-200 bg-slate-50/60">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-xs font-bold text-slate-800 flex items-center gap-1.5">
                <FileText className="w-4 h-4 text-slate-600" />
                <span>进度备份与数据迁移</span>
              </h3>
            </div>

            <div className="flex items-center gap-2">
              <button
                id="btn-backup-json"
                onClick={handleBackupJSON}
                className="flex-1 inline-flex items-center justify-center gap-1.5 py-1.5 px-3 bg-white border border-slate-300 rounded-lg text-xs font-semibold text-slate-700 hover:bg-slate-100 transition-colors"
              >
                <Download className="w-3.5 h-3.5" />
                <span>备份数据 (JSON)</span>
              </button>

              <button
                id="btn-import-json"
                onClick={() => fileInputRef.current?.click()}
                className="flex-1 inline-flex items-center justify-center gap-1.5 py-1.5 px-3 bg-white border border-slate-300 rounded-lg text-xs font-semibold text-slate-700 hover:bg-slate-100 transition-colors"
              >
                <Upload className="w-3.5 h-3.5" />
                <span>恢复备份数据</span>
              </button>

              <input
                type="file"
                ref={fileInputRef}
                onChange={handleFileImport}
                accept=".json"
                className="hidden"
              />
            </div>

            {importStatus && (
              <div className="mt-2 text-xs font-medium text-slate-700">
                {importStatus}
              </div>
            )}
          </div>
        </div>

        {/* Footer */}
        <div className="mt-6 flex justify-end">
          <button
            onClick={onClose}
            className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs sm:text-sm font-semibold rounded-lg transition-colors"
          >
            完成
          </button>
        </div>
      </div>
    </div>
  );
};
