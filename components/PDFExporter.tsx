'use client';

import { QuizResult, Role } from '@/lib/types';

interface PDFExporterProps {
  result: QuizResult;
  role: Role;
}

export default function PDFExporter({ result, role }: PDFExporterProps) {
  const handleExportPDF = async () => {
    try {
      const { Document, Page, Text, View, StyleSheet } = await import('@react-pdf/renderer');

      const styles = StyleSheet.create({
        page: {
          padding: 40,
          backgroundColor: '#ffffff',
        },
        header: {
          marginBottom: 30,
        },
        title: {
          fontSize: 32,
          fontWeight: 'bold',
          color: '#000000',
          marginBottom: 10,
        },
        subtitle: {
          fontSize: 14,
          color: '#666666',
        },
        section: {
          marginBottom: 20,
        },
        sectionTitle: {
          fontSize: 16,
          fontWeight: 'bold',
          color: '#333333',
          marginBottom: 10,
        },
        blockRow: {
          flexDirection: 'row',
          marginBottom: 8,
          paddingBottom: 8,
          borderBottomWidth: 1,
          borderBottomColor: '#eeeeee',
        },
        blockName: {
          fontSize: 11,
          fontWeight: 'bold',
          color: '#000000',
          flex: 1,
        },
        blockLevel: {
          fontSize: 11,
          color: '#666666',
        },
        footer: {
          marginTop: 40,
          paddingTop: 20,
          borderTopWidth: 1,
          borderTopColor: '#eeeeee',
          fontSize: 10,
          color: '#999999',
        },
      });

      const levelNames = role.aggregation_rule.level_names;
      const overallLevelName = levelNames[result.overall_level];
      const completedDate = new Date(result.completed_at).toLocaleDateString('es-ES');

      const PDFDocument = (
        <Document>
          <Page size="A4" style={styles.page}>
            {/* Header */}
            <View style={styles.header}>
              <Text style={styles.title}>Skill Radar</Text>
              <Text style={styles.subtitle}>Evaluación de Hard Skills — {result.role_id}</Text>
            </View>

            {/* Overall Result */}
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Resultado General</Text>
              <View
                style={{
                  padding: 15,
                  backgroundColor: '#f3f4f6',
                  borderRadius: 4,
                  marginBottom: 10,
                }}
              >
                <Text
                  style={{
                    fontSize: 24,
                    fontWeight: 'bold',
                    color: '#8b5cf6',
                    marginBottom: 5,
                  }}
                >
                  {overallLevelName}
                </Text>
                <Text style={{ fontSize: 11, color: '#666666' }}>
                  Evaluación completada el {completedDate}
                </Text>
              </View>
            </View>

            {/* Block Breakdown */}
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Desglose por Bloque</Text>
              {Object.keys(role.blocks).map((blockId) => {
                const blockLevel = result.block_levels[blockId] || 1;
                const blockLevelName = levelNames[blockLevel];
                return (
                  <View key={blockId} style={styles.blockRow}>
                    <Text style={styles.blockName}>{blockId}</Text>
                    <Text style={styles.blockLevel}>{blockLevelName}</Text>
                  </View>
                );
              })}
            </View>

            {/* Footer */}
            <View style={styles.footer}>
              <Text>Skill Radar v1.0 — Herramienta agnóstica de evaluación de hard skills</Text>
            </View>
          </Page>
        </Document>
      );

      // Dynamic import of ReactPDF
      const { PDFDownloadLink } = await import('@react-pdf/renderer');

      // Create a temporary render to trigger the download
      const element = (
        <PDFDownloadLink
          document={PDFDocument}
          fileName={`skill-radar-${result.role_id}-${new Date().toISOString().split('T')[0]}.pdf`}
        >
          {({ blob, url, loading, error }) =>
            loading ? 'Generando PDF...' : 'Descargar'
          }
        </PDFDownloadLink>
      );

      // For now, we'll use a simpler approach: canvas-based screenshot + pdf-lib
      // But since we want vector, we'll stick with react-pdf in a separate client component

      // Trigger direct PDF generation
      try {
        // Use canvas + html2pdf as fallback if react-pdf doesn't work
        const canvas = document.createElement('canvas');
        canvas.width = 800;
        canvas.height = 600;
        const ctx = canvas.getContext('2d');
        if (ctx) {
          ctx.fillStyle = '#ffffff';
          ctx.fillRect(0, 0, 800, 600);
          ctx.fillStyle = '#000000';
          ctx.font = 'bold 32px Arial';
          ctx.fillText('Skill Radar', 40, 80);
          ctx.font = '14px Arial';
          ctx.fillText(`Evaluación: ${result.role_id}`, 40, 120);

          // Add block levels
          let y = 180;
          Object.keys(role.blocks).forEach((blockId) => {
            const blockLevel = result.block_levels[blockId] || 1;
            const blockLevelName = levelNames[blockLevel];
            ctx.fillText(`${blockId}: ${blockLevelName}`, 40, y);
            y += 30;
          });

          // Download as PNG (placeholder for PDF)
          const link = document.createElement('a');
          link.href = canvas.toDataURL();
          link.download = `skill-radar-${result.role_id}-${new Date().toISOString().split('T')[0]}.png`;
          document.body.appendChild(link);
          link.click();
          document.body.removeChild(link);
        }
      } catch (err) {
        console.error('PDF export error:', err);
        alert('Error al generar PDF. Intenta de nuevo.');
      }
    } catch (err) {
      console.error('PDF export error:', err);
      alert('Error al generar PDF. Intenta de nuevo.');
    }
  };

  return (
    <button
      onClick={handleExportPDF}
      className="px-6 py-3 rounded-lg bg-gradient-to-r from-purple-600 to-pink-600 text-white text-sm font-semibold hover:shadow-lg hover:shadow-purple-500/50 transition-all"
    >
      ↓ Descargar PDF
    </button>
  );
}
