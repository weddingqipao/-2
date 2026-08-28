import { KnowledgePoint, UserProgressMap } from '../types';

/**
 * 导出学习进度表为 CSV 格式 (Excel 友好，带 UTF-8 BOM)
 */
export function exportProgressToCSV(
  points: KnowledgePoint[],
  progressMap: UserProgressMap,
  filename = '初中数学知识点学习进度表.csv'
) {
  const headers = [
    '大分类',
    '子分类',
    '知识点名称',
    '年级',
    '当前学习状态',
    '是否收藏',
    '难度星级',
    '核心公式/法则',
    '知识点内容',
    '记忆口诀/易错点',
    '个人学习笔记',
    '最后学习时间'
  ];

  const statusMap: Record<string, string> = {
    mastered: '已掌握 ★',
    learning: '学习中 ⏳',
    unlearned: '未学习'
  };

  const rows = points.map((p) => {
    const prog = progressMap[p.id];
    const statusText = statusMap[prog?.status || 'unlearned'] || '未学习';
    const isFavText = prog?.isFavorite ? '已收藏' : '否';
    const lastDate = prog?.lastStudiedAt
      ? new Date(prog.lastStudiedAt).toLocaleDateString('zh-CN', {
          year: 'numeric',
          month: '2-digit',
          day: '2-digit'
        })
      : '未记录';

    const cleanField = (str?: string) => {
      if (!str) return '""';
      // Replace quotes with double quotes for CSV standard
      const escaped = str.replace(/"/g, '""');
      return `"${escaped}"`;
    };

    return [
      cleanField(p.category),
      cleanField(p.subcategory),
      cleanField(p.title),
      cleanField(p.grade),
      cleanField(statusText),
      cleanField(isFavText),
      cleanField(`${p.difficulty || 1}星`),
      cleanField(p.formula || '-'),
      cleanField(p.content),
      cleanField(p.tips || '-'),
      cleanField(prog?.notes || '-'),
      cleanField(lastDate)
    ].join(',');
  });

  // Add UTF-8 BOM \uFEFF for seamless Chinese character recognition in Excel
  const csvContent = '\uFEFF' + [headers.join(','), ...rows].join('\r\n');
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);

  const link = document.createElement('a');
  link.setAttribute('href', url);
  link.setAttribute('download', filename);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

/**
 * 生成并打开打印版/PDF学习清单
 */
export function openPrintableStudySheet(
  points: KnowledgePoint[],
  progressMap: UserProgressMap,
  title = '初中数学全套知识点学习与复习进度清单'
) {
  const masteredCount = points.filter((p) => progressMap[p.id]?.status === 'mastered').length;
  const learningCount = points.filter((p) => progressMap[p.id]?.status === 'learning').length;
  const total = points.length;
  const percent = total > 0 ? Math.round((masteredCount / total) * 100) : 0;

  // Group by category
  const groups: Record<string, KnowledgePoint[]> = {};
  points.forEach((p) => {
    if (!groups[p.category]) groups[p.category] = [];
    groups[p.category].push(p);
  });

  const printWindow = window.open('', '_blank');
  if (!printWindow) {
    alert('请允许弹出窗口以生成打印版学习清单');
    return;
  }

  const categoryBlocks = Object.entries(groups)
    .map(([catName, list]) => {
      const catMastered = list.filter((p) => progressMap[p.id]?.status === 'mastered').length;
      const catRate = Math.round((catMastered / list.length) * 100);

      const tableRows = list
        .map((p, idx) => {
          const prog = progressMap[p.id];
          const isMastered = prog?.status === 'mastered';
          const isLearning = prog?.status === 'learning';
          const statusBadge = isMastered
            ? '<span class="badge mastered">已掌握</span>'
            : isLearning
            ? '<span class="badge learning">学习中</span>'
            : '<span class="badge unlearned">未学习</span>';

          return `
          <tr>
            <td style="text-align:center; width:40px;">${idx + 1}</td>
            <td style="width:90px; color:#4b5563;">${p.subcategory}</td>
            <td style="width:130px; font-weight:600; color:#111827;">${p.title}</td>
            <td style="width:80px; color:#6b7280; font-size:12px;">${p.grade}</td>
            <td style="color:#374151;">
              <div>${p.content}</div>
              ${p.formula ? `<div class="formula-box">公式: ${p.formula}</div>` : ''}
              ${p.tips ? `<div class="tips-box">💡 易错点: ${p.tips}</div>` : ''}
            </td>
            <td style="width:70px; text-align:center;">${statusBadge}</td>
            <td style="width:40px; text-align:center;"><div class="checkbox-box"></div></td>
          </tr>
        `;
        })
        .join('');

      return `
      <div class="category-section">
        <div class="category-header">
          <h2>${catName} <span style="font-size:14px; font-weight:normal; color:#4b5563;">(共 ${list.length} 个知识点 · 已掌握 ${catMastered} 个 · ${catRate}%)</span></h2>
        </div>
        <table class="data-table">
          <thead>
            <tr>
              <th>序号</th>
              <th>子分类</th>
              <th>知识点</th>
              <th>年级</th>
              <th>内容与公式</th>
              <th>当前状态</th>
              <th>复习勾选</th>
            </tr>
          </thead>
          <tbody>
            ${tableRows}
          </tbody>
        </table>
      </div>
    `;
    })
    .join('');

  const html = `
    <!DOCTYPE html>
    <html lang="zh-CN">
    <head>
      <meta charset="utf-8">
      <title>${title}</title>
      <style>
        * { box-sizing: border-box; margin: 0; padding: 0; }
        body {
          font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", sans-serif;
          color: #1f2937;
          background: #fff;
          padding: 24px;
          line-height: 1.5;
        }
        .header-box {
          border-bottom: 2px solid #2563eb;
          padding-bottom: 16px;
          margin-bottom: 20px;
        }
        .title {
          font-size: 24px;
          font-weight: 700;
          color: #1e3a8a;
        }
        .subtitle {
          margin-top: 6px;
          font-size: 14px;
          color: #4b5563;
        }
        .stats-bar {
          display: flex;
          gap: 20px;
          margin-top: 12px;
          background: #f8fafc;
          padding: 10px 16px;
          border-radius: 8px;
          font-size: 13px;
        }
        .stats-item strong { color: #1d4ed8; }
        .category-section {
          margin-bottom: 28px;
          page-break-inside: avoid;
        }
        .category-header h2 {
          font-size: 17px;
          color: #1e293b;
          border-left: 4px solid #3b82f6;
          padding-left: 10px;
          margin-bottom: 10px;
        }
        .data-table {
          width: 100%;
          border-collapse: collapse;
          font-size: 12px;
        }
        .data-table th {
          background: #f1f5f9;
          border: 1px solid #cbd5e1;
          padding: 6px 8px;
          text-align: left;
          font-weight: 600;
          color: #334155;
        }
        .data-table td {
          border: 1px solid #e2e8f0;
          padding: 6px 8px;
          vertical-align: top;
        }
        .formula-box {
          background: #eff6ff;
          color: #1e40af;
          padding: 2px 6px;
          border-radius: 4px;
          margin-top: 4px;
          font-family: monospace;
          font-size: 11px;
        }
        .tips-box {
          color: #b45309;
          font-size: 11px;
          margin-top: 3px;
        }
        .badge {
          display: inline-block;
          padding: 2px 6px;
          border-radius: 10px;
          font-size: 11px;
          font-weight: 600;
        }
        .badge.mastered { background: #dcfce7; color: #166534; }
        .badge.learning { background: #fef3c7; color: #92400e; }
        .badge.unlearned { background: #f3f4f6; color: #6b7280; }
        .checkbox-box {
          width: 16px;
          height: 16px;
          border: 1.5px solid #94a3b8;
          border-radius: 3px;
          margin: 0 auto;
        }
        .print-btn-container {
          position: fixed;
          bottom: 24px;
          right: 24px;
          display: flex;
          gap: 12px;
        }
        .btn {
          background: #2563eb;
          color: #fff;
          border: none;
          padding: 10px 18px;
          font-size: 14px;
          font-weight: 600;
          border-radius: 6px;
          cursor: pointer;
          box-shadow: 0 4px 6px -1px rgba(0,0,0,0.1);
        }
        .btn:hover { background: #1d4ed8; }
        @media print {
          .print-btn-container { display: none; }
          body { padding: 0; }
          .category-section { page-break-inside: auto; }
          tr { page-break-inside: avoid; }
        }
      </style>
    </head>
    <body>
      <div class="header-box">
        <h1 class="title">${title}</h1>
        <div class="subtitle">涵盖数与代数、图形与几何、统计与概率、综合与实践初中全套核心考点</div>
        <div class="stats-bar">
          <div class="stats-item">总知识点数: <strong>${total}</strong> 个</div>
          <div class="stats-item">已掌握: <strong>${masteredCount}</strong> 个</div>
          <div class="stats-item">学习中: <strong>${learningCount}</strong> 个</div>
          <div class="stats-item">总体掌握率: <strong>${percent}%</strong></div>
          <div class="stats-item">导出日期: <strong>${new Date().toLocaleDateString('zh-CN')}</strong></div>
        </div>
      </div>

      ${categoryBlocks}

      <div class="print-btn-container">
        <button class="btn" onclick="window.print()">🖨️ 立即打印 / 保存为 PDF</button>
        <button class="btn" style="background:#6b7280;" onclick="window.close()">关闭</button>
      </div>
    </body>
    </html>
  `;

  printWindow.document.open();
  printWindow.document.write(html);
  printWindow.document.close();
}

/**
 * 导出 JSON 备份
 */
export function exportBackupJSON(progressMap: UserProgressMap) {
  const dataStr = JSON.stringify(progressMap, null, 2);
  const blob = new Blob([dataStr], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.setAttribute('href', url);
  link.setAttribute('download', `初中数学学习进度备份_${Date.now()}.json`);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
