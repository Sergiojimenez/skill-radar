'use client';

import { useContext } from 'react';
import { QuizResult, Role } from '@/lib/types';
import { AppContext } from '@/lib/context';
import { t } from '@/lib/i18n';

interface PDFExporterProps {
  result: QuizResult;
  role: Role;
}

export default function PDFExporter({ result, role }: PDFExporterProps) {
  const context = useContext(AppContext);
  const lang = context?.lang || 'es';

  const handleExportPDF = async () => {
    try {
      const levelNames = role.aggregation_rule.level_names;
      const overallLevelName = levelNames[result.overall_level];
      const completedDate = new Date(result.completed_at).toLocaleDateString('es-ES');

      const canvas = document.createElement('canvas');
      canvas.width = 1000;
      canvas.height = 2400;
      const ctx = canvas.getContext('2d');

      if (!ctx) return;

      // Background
      ctx.fillStyle = '#FAFAF8';
      ctx.fillRect(0, 0, 1000, 2400);

      let y = 80;

      // Header
      ctx.fillStyle = '#0F0F0F';
      ctx.font = 'bold 56px Georgia, serif';
      ctx.fillText('Skill Radar', 60, y);
      y += 80;

      ctx.font = '18px Arial';
      ctx.fillStyle = '#666';
      ctx.fillText(`${result.role_id} • ${completedDate}`, 60, y);
      y += 50;

      // Divider
      ctx.fillStyle = '#E5E3E0';
      ctx.fillRect(60, y, 880, 2);
      y += 50;

      // Result Hero
      ctx.fillStyle = '#F0F8FF';
      ctx.fillRect(40, y - 20, 920, 140);
      ctx.strokeStyle = '#00A8E8';
      ctx.lineWidth = 3;
      ctx.strokeRect(40, y - 20, 920, 140);

      ctx.fillStyle = '#00A8E8';
      ctx.font = 'bold 64px Georgia, serif';
      ctx.fillText(overallLevelName, 80, y + 80);

      ctx.fillStyle = '#0F0F0F';
      ctx.font = '18px Arial';
      ctx.fillText('Nivel General', 80, y + 110);
      y += 180;

      // Block scores section
      ctx.fillStyle = '#0F0F0F';
      ctx.font = 'bold 28px Georgia, serif';
      ctx.fillText('Puntuación por Bloque', 60, y);
      y += 50;

      const blockIds = Object.keys(role.blocks);
      const maxBarWidth = 700;

      blockIds.forEach((blockId) => {
        const blockLevel = result.block_levels[blockId] || 1;
        const blockLevelName = levelNames[blockLevel];
        const percentage = (blockLevel / 4) * 100;

        // Block name
        ctx.fillStyle = '#0F0F0F';
        ctx.font = 'bold 16px Arial';
        ctx.fillText(blockId, 60, y);

        // Bar background
        ctx.fillStyle = '#E5E3E0';
        ctx.fillRect(60, y + 12, maxBarWidth, 20);

        // Bar fill
        ctx.fillStyle = '#00A8E8';
        ctx.fillRect(60, y + 12, (maxBarWidth * blockLevel) / 4, 20);

        // Score label
        ctx.fillStyle = '#0F0F0F';
        ctx.font = 'bold 14px Arial';
        ctx.textAlign = 'right';
        ctx.fillText(blockLevelName, 800, y + 26);
        ctx.textAlign = 'left';

        y += 50;
      });

      y += 30;

      // Skills breakdown
      ctx.fillStyle = '#0F0F0F';
      ctx.font = 'bold 28px Georgia, serif';
      ctx.fillText('Desglose de Hard Skills', 60, y);
      y += 50;

      blockIds.forEach((blockId) => {
        const block = role.blocks[blockId];
        const skills = Object.keys(block.skills);

        // Block header
        ctx.fillStyle = '#00A8E8';
        ctx.font = 'bold 18px Arial';
        ctx.fillText(blockId, 60, y);
        y += 35;

        // Skills in this block
        skills.forEach((skillId) => {
          const skillLevel = result.skill_levels[skillId] || 1;
          const skillLevelName = levelNames[skillLevel];

          ctx.fillStyle = '#0F0F0F';
          ctx.font = '14px Arial';
          ctx.fillText(`• ${skillId}`, 80, y);

          ctx.fillStyle = '#666';
          ctx.textAlign = 'right';
          ctx.fillText(skillLevelName, 950, y);
          ctx.textAlign = 'left';

          y += 28;
        });

        y += 15;
      });

      y += 20;

      // Summary
      ctx.fillStyle = '#0F0F0F';
      ctx.font = 'bold 28px Georgia, serif';
      ctx.fillText('Resumen', 60, y);
      y += 50;

      const avgBlockLevel =
        Object.values(result.block_levels).reduce((a, b) => a + b, 0) / blockIds.length;
      const skillCount = Object.keys(result.skill_levels).length;

      ctx.fillStyle = '#666';
      ctx.font = '16px Arial';
      const summaryLines = [
        `Total skills evaluadas: ${skillCount}`,
        `Promedio por bloque: ${avgBlockLevel.toFixed(1)}/4`,
        `Fecha de evaluación: ${completedDate}`,
      ];

      summaryLines.forEach((line) => {
        ctx.fillText(line, 80, y);
        y += 35;
      });

      y += 30;

      // Footer
      ctx.fillStyle = '#E5E3E0';
      ctx.fillRect(0, y, 1000, 2);
      y += 40;

      ctx.fillStyle = '#999';
      ctx.font = '12px Arial';
      ctx.fillText('Skill Radar • Herramienta agnóstica de evaluación de hard skills', 60, y);
      ctx.fillText('Guarda este informe para comparar tu evolución en futuras evaluaciones', 60, y + 30);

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
      {t('results.download', lang)}
    </button>
  );
}
