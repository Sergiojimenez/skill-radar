'use client';

import Link from 'next/link';
import { SkillsFramework } from '@/lib/types';

export interface RoleSelectorProps {
  framework: SkillsFramework;
}

const roleColors: Record<string, string> = {
  'Product Design': '#00A8E8',
  'Vídeo y Motion': '#00A8E8',
  'Creativo y ASO': '#F59E0B',
  'Design Manager': '#A855F7',
};

export default function RoleSelector({ framework }: RoleSelectorProps) {
  const roles = Object.keys(framework.roles);

  return (
    <div className="min-h-screen bg-[#FAFAF8]">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Crimson+Text:wght@400;600;700&family=Inter:wght@400;500;600;700&display=swap');

        * {
          font-family: 'Inter', system-ui, sans-serif;
        }
        h1, h2, h3, h4, h5, h6 {
          font-family: 'Crimson Text', Georgia, serif;
        }
      `}</style>

      {/* Hero Section */}
      <div className="max-w-6xl mx-auto px-8 pt-20 pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left: Statement */}
          <div>
            <p className="text-xs font-bold text-[#00A8E8] uppercase tracking-widest mb-4">
              Autoevaluación
            </p>
            <h1 className="text-6xl lg:text-7xl font-bold text-[#0F0F0F] leading-tight mb-6">
              Conoce tus hard skills
            </h1>
            <p className="text-lg text-[#404040] leading-relaxed mb-8 max-w-lg">
              Responde preguntas sobre tu día a día. Visualiza exactamente dónde destacas en cada bloque de competencias.
            </p>
            <div className="flex gap-4 flex-col sm:flex-row">
              <Link
                href={`/quiz/${encodeURIComponent(roles[0])}`}
                className="px-8 py-3.5 rounded-lg bg-[#00A8E8] text-white font-semibold hover:bg-[#0095c7] transition-colors text-center"
              >
                Comenzar evaluación
              </Link>
              <a
                href="#roles"
                className="px-8 py-3.5 rounded-lg bg-white border border-[#E5E3E0] text-[#0F0F0F] font-semibold hover:bg-[#FFFBF8] transition-colors text-center"
              >
                Ver todos los roles
              </a>
            </div>
          </div>

          {/* Right: Animated Spider Chart */}
          <div className="hidden lg:flex items-center justify-center">
            <style>{`
              @keyframes spiderDraw {
                0% {
                  stroke-dashoffset: 400;
                }
                100% {
                  stroke-dashoffset: 0;
                }
              }

              @keyframes vertexPulse {
                0%, 100% {
                  r: 5;
                  opacity: 1;
                }
                50% {
                  r: 7;
                  opacity: 0.8;
                }
              }

              @keyframes fillGrow {
                0% {
                  fill-opacity: 0;
                }
                50% {
                  fill-opacity: 0.15;
                }
                100% {
                  fill-opacity: 0.25;
                }
              }

              @keyframes labelFade {
                0% {
                  opacity: 0;
                }
                70% {
                  opacity: 0;
                }
                100% {
                  opacity: 1;
                }
              }

              .spider-polygon {
                stroke-dasharray: 400;
                animation: spiderDraw 2.5s ease-out forwards, fillGrow 3s ease-out forwards;
                animation-iteration-count: infinite;
                animation-delay: 0s, 0s;
              }

              .spider-vertex {
                animation: vertexPulse 2s ease-in-out infinite;
              }

              .spider-vertex:nth-child(1) { animation-delay: 4.5s; }
              .spider-vertex:nth-child(2) { animation-delay: 4.7s; }
              .spider-vertex:nth-child(3) { animation-delay: 4.9s; }
              .spider-vertex:nth-child(4) { animation-delay: 5.1s; }
              .spider-vertex:nth-child(5) { animation-delay: 5.3s; }

              .spider-label {
                animation: labelFade 3s ease-out forwards infinite;
                animation-delay: 2.1s;
              }

              .spider-grid {
                opacity: 0.6;
              }
            `}</style>

            <svg width="320" height="320" viewBox="0 0 300 300" className="drop-shadow-lg">
              {/* Animated grid */}
              {[1, 2, 3, 4].map((level) => {
                const r = (level / 4) * 110;
                return (
                  <circle
                    key={`grid-${level}`}
                    cx="150"
                    cy="150"
                    r={r}
                    fill="none"
                    stroke="#E5E3E0"
                    strokeWidth="1"
                    className="spider-grid"
                  />
                );
              })}

              {/* Axes */}
              {['Design', 'Tech', 'Strategy', 'Craft'].map((label, i) => {
                const angle = (i / 4) * Math.PI * 2 - Math.PI / 2;
                const x = 150 + 130 * Math.cos(angle);
                const y = 150 + 130 * Math.sin(angle);
                const labelX = 150 + 160 * Math.cos(angle);
                const labelY = 150 + 160 * Math.sin(angle);

                return (
                  <g key={`axis-${i}`}>
                    <line x1="150" y1="150" x2={x} y2={y} stroke="#E5E3E0" strokeWidth="1" />
                    <text
                      x={labelX}
                      y={labelY}
                      textAnchor="middle"
                      dominantBaseline="middle"
                      fontSize="13"
                      fontWeight="700"
                      fill="#0F0F0F"
                      fontFamily="'Crimson Text', serif"
                      className="spider-label"
                    >
                      {label}
                    </text>
                  </g>
                );
              })}

              {/* Animated polygon + fill */}
              <polygon
                points="150,40 200,120 160,180 100,180 60,120"
                fill="#00A8E8"
                stroke="#00A8E8"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="spider-polygon"
              />

              {/* Animated vertices */}
              {[
                { x: 150, y: 40 },
                { x: 200, y: 120 },
                { x: 160, y: 180 },
                { x: 100, y: 180 },
                { x: 60, y: 120 },
              ].map((point, i) => (
                <circle
                  key={`v-${i}`}
                  cx={point.x}
                  cy={point.y}
                  r="5"
                  fill="#00A8E8"
                  stroke="#FAFAF8"
                  strokeWidth="2.5"
                  className="spider-vertex"
                />
              ))}

              {/* Center pulse indicator */}
              <circle
                cx="150"
                cy="150"
                r="3"
                fill="#00A8E8"
                opacity="0.6"
              />
            </svg>
          </div>
        </div>
      </div>

      {/* Roles Section */}
      <div className="max-w-6xl mx-auto px-8 py-20" id="roles">
        <h2 className="text-4xl font-bold text-[#0F0F0F] mb-12">
          Elige tu rol
        </h2>

        <div className="space-y-4">
          {roles.map((roleId, idx) => {
            const role = framework.roles[roleId];
            const accentColor = roleColors[role.name] || '#00A8E8';
            const blockCount = Object.keys(role.blocks).length;
            const skillCount = Object.values(role.blocks).reduce(
              (acc, b) => acc + Object.keys(b.skills).length,
              0
            );

            return (
              <Link
                key={roleId}
                href={`/quiz/${encodeURIComponent(roleId)}`}
                className="group block rounded-lg border border-[#E5E3E0] bg-white overflow-hidden hover:border-[#00A8E8] hover:shadow-md transition-all duration-300"
                style={{
                  borderLeftWidth: '4px',
                  borderLeftColor: accentColor,
                }}
              >
                <div className="px-8 py-6 flex items-start justify-between gap-8">
                  <div className="flex-1">
                    <h3 style={{ fontFamily: "'Crimson Text', serif" }} className="text-2xl font-bold text-[#0F0F0F] mb-2">
                      {role.name}
                    </h3>
                    <p className="text-sm text-[#666] mb-4">
                      Evaluación completa de competencias transversales
                    </p>

                    {/* Metrics */}
                    <div className="flex gap-8">
                      <div>
                        <p className="text-xs font-bold text-[#00A8E8] uppercase tracking-wider mb-1">
                          Bloques
                        </p>
                        <p className="text-lg font-bold text-[#0F0F0F]">
                          {blockCount}
                        </p>
                      </div>
                      <div>
                        <p className="text-xs font-bold text-[#00A8E8] uppercase tracking-wider mb-1">
                          Hard Skills
                        </p>
                        <p className="text-lg font-bold text-[#0F0F0F]">
                          {skillCount}
                        </p>
                      </div>
                      <div>
                        <p className="text-xs font-bold text-[#00A8E8] uppercase tracking-wider mb-1">
                          Preguntas
                        </p>
                        <p className="text-lg font-bold text-[#0F0F0F]">
                          {role.questions.length}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* CTA */}
                  <div className="flex-shrink-0 flex items-center justify-center w-16 h-16 rounded-lg bg-[#FFFBF8] group-hover:bg-[#F5F3F0] transition-colors">
                    <span
                      className="text-2xl font-bold"
                      style={{ color: accentColor }}
                    >
                      →
                    </span>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </div>

      {/* Footer */}
      <div className="max-w-6xl mx-auto px-8 py-16 border-t border-[#E5E3E0]">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6">
          <p className="text-sm text-[#666]">
            Basado en <span className="font-semibold text-[#0F0F0F]">Career Path 2026</span> — framework agnóstico de hard skills
          </p>
          <Link
            href="/admin"
            className="text-sm text-[#00A8E8] hover:text-[#0095c7] font-semibold transition-colors"
          >
            Editor de contenido →
          </Link>
        </div>
      </div>
    </div>
  );
}
