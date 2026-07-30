'use client';

import { QuizResult, Role } from '@/lib/types';

interface PDFExporterProps {
  result: QuizResult;
  role: Role;
}

export default function PDFExporter({ result, role }: PDFExporterProps) {
  const handleExportPDF = async () => {
    try {
      const levelNames = role.aggregation_rule.level_names;
      const overallLevelName = levelNames[result.overall_level];
      const completedDate = new Date(result.completed_at).toLocaleDateString('es-ES');

      const canvas = document.createElement('canvas');
      canvas.width = 900;
      canvas.height = 1200;
      const ctx = canvas.getContext('2d');

      if (!ctx) return;

      ctx.fillStyle = '#FAFAF8';
      ctx.fillRect(0, 0, 900, 1200);

      let y = 60;

      ctx.fillStyle = '#0F0F0F';
      ctx.font = 'bold 48px Georgia, serif';
      ctx.fillText('Skill Radar', 50, y);
      y += 70;

      ctx.font = '16px Arial';
      ctx.fillStyle = '#666';
      ctx.fillText(`Evaluación: ${result.role_id}`, 50, y);
      y += 40;

      ctx.fillStyle = '#E5E3E0';
      ctx.fillRect(0, y, 900, 1);
      y += 50;

      ctx.fillStyle = '#0F0F0F';
      ctx.font = 'bold 24px Georgia, serif';
      ctx.fillText('Resultado General', 50, y);
      y += 45;

      ctx.fillStyle = '#FFFBF8';
      ctx.fillRect(40, y - 30, 820, 80);
      ctx.strokeStyle = '#E5E3E0';
      ctx.lineWidth = 1;
      ctx.strokeRect(40, y - 30, 820, 80);

      ctx.fillStyle = '#00A8E8';
      ctx.font = 'bold 40px Georgia, serif';
      ctx.fillText(overallLevelName, 60, y + 20);

      ctx.fillStyle = '#666';
      ctx.font = '14px Arial';
      ctx.fillText(`Completado: ${completedDate}`, 60, y + 50);
      y += 120;

      ctx.fillStyle = '#0F0F0F';
      ctx.font = 'bold 24px Georgia, serif';
      ctx.fillText('Desglose por Bloque', 50, y);
      y += 45;

      Object.keys(role.blocks).forEach((blockId) => {
        const blockLevel = result.block_levels[blockId] || 1;
        const blockLevelName = levelNames[blockLevel];

        ctx.fillStyle = '#FFFBF8';
        ctx.fillRect(40, y - 20, 820, 50);
        ctx.strokeStyle = '#E5E3E0';
        ctx.lineWidth = 1;
        ctx.strokeRect(40, y - 20, 820, 50);

        ctx.fillStyle = '#0F0F0F';
        ctx.font = 'bold 16px Arial';
        ctx.fillText(blockId, 60, y + 10);

        ctx.fillStyle = '#00A8E8';
        ctx.font = 'bold 14px Arial';
        ctx.textAlign = 'right';
        ctx.fillText(blockLevelName, 840, y + 10);
        ctx.textAlign = 'left';

        y += 60;
      });

      ctx.fillStyle = '#E5E3E0';
      ctx.fillRect(0, y, 900, 1);
      y += 30;

      ctx.fillStyle = '#666';
      ctx.font = '12px Arial';
      ctx.fillText('Skill Radar v1.0 — Herramienta agnóstica de evaluación de hard skills', 50, y);

      const link = document.createElement('a');
      link.href = canvas.toDataURL('image/png');
      link.download = `skill-radar-${result.role_id}-${new Date().toISOString().split('T')[0]}.png`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } catch (err) {
      console.error('Export error:', err);
    }
  };

  return (
    <button
      onClick={handleExportPDF}
      className="px-6 py-3 rounded-lg bg-[#00A8E8] text-white text-sm font-semibold hover:bg-[#0095c7] transition-colors"
    >
      ↓ Descargar resultado
    </button>
  );
}
