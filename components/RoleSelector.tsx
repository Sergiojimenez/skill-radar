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
    <div className="min-h-screen bg-[#FAFAF8] overflow-hidden">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Crimson+Text:wght@400;600;700&family=Inter:wght@400;500;600;700&display=swap');

        * {
          font-family: 'Inter', system-ui, sans-serif;
        }
        h1, h2, h3, h4, h5, h6 {
          font-family: 'Crimson Text', Georgia, serif;
        }

        @keyframes spiderRotate {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }

        @keyframes spiderPulse {
          0%, 100% { opacity: 0.08; }
          50% { opacity: 0.12; }
        }

        @keyframes vertexGlow {
          0%, 100% { r: 4; opacity: 0.15; }
          50% { r: 6; opacity: 0.2; }
        }

        .bg-spider {
          position: fixed;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          z-index: 0;
          pointer-events: none;
        }

        .bg-spider svg {
          animation: spiderRotate 20s linear infinite, spiderPulse 4s ease-in-out infinite;
        }
      `}</style>

      {/* Background animated spider chart - 10% opacity */}
      <div className="bg-spider">
        <svg width="800" height="800" viewBox="0 0 300 300">
          {/* Grid */}
          {[1, 2, 3, 4].map((level) => {
            const r = (level / 4) * 110;
            return (
              <circle
                key={`bg-grid-${level}`}
                cx="150"
                cy="150"
                r={r}
                fill="none"
                stroke="#00A8E8"
                strokeWidth="0.5"
                opacity="0.15"
              />
            );
          })}

          {/* Axes */}
          {['Design', 'Tech', 'Strategy', 'Craft'].map((label, i) => {
            const angle = (i / 4) * Math.PI * 2 - Math.PI / 2;
            const x = 150 + 130 * Math.cos(angle);
            const y = 150 + 130 * Math.sin(angle);
            return (
              <g key={`bg-axis-${i}`}>
                <line
                  x1="150"
                  y1="150"
                  x2={x}
                  y2={y}
                  stroke="#00A8E8"
                  strokeWidth="0.5"
                  opacity="0.1"
                />
              </g>
            );
          })}

          {/* Background polygon */}
          <polygon
            points="150,40 210,130 170,200 90,200 50,130"
            fill="#00A8E8"
            opacity="0.1"
            stroke="none"
          />

          {/* Background vertices */}
          {[
            { x: 150, y: 40 },
            { x: 210, y: 130 },
            { x: 170, y: 200 },
            { x: 90, y: 200 },
            { x: 50, y: 130 },
          ].map((point, i) => (
            <circle
              key={`bg-v-${i}`}
              cx={point.x}
              cy={point.y}
              r="4"
              fill="#00A8E8"
              opacity="0.15"
            />
          ))}
        </svg>
      </div>

      {/* Hero Section - Centered */}
      <div className="relative z-10 min-h-screen flex items-center justify-center px-8">
        <div className="max-w-3xl text-center">
          <p className="text-xs font-bold text-[#00A8E8] uppercase tracking-widest mb-6">
            Autoevaluación de Hard Skills
          </p>

          <h1 className="text-7xl md:text-8xl font-bold text-[#0F0F0F] mb-8 leading-tight">
            Descubre dónde <br />
            <span className="text-[#00A8E8]">destacas</span>
          </h1>

          <p className="text-xl text-[#404040] mb-12 leading-relaxed max-w-2xl mx-auto">
            Responde preguntas sobre tu día a día. Visualiza exactamente tu posición en cada bloque de competencias y obtén un mapa claro de crecimiento.
          </p>

          {/* CTAs - Prominent */}
          <div className="flex gap-4 flex-col sm:flex-row justify-center mb-16">
            <Link
              href={`/quiz/${encodeURIComponent(roles[0])}`}
              className="px-10 py-4 rounded-full bg-[#00A8E8] text-white font-bold text-lg hover:bg-[#0095c7] transition-all hover:shadow-lg hover:scale-105"
            >
              Comenzar ahora
            </Link>
            <a
              href="#roles"
              className="px-10 py-4 rounded-full bg-white border-2 border-[#00A8E8] text-[#00A8E8] font-bold text-lg hover:bg-[#F0F8FF] transition-colors"
            >
              Ver todos los roles
            </a>
          </div>

          {/* Trust indicator */}
          <p className="text-sm text-[#666]">
            Evaluación completa en <span className="font-bold">~5 minutos</span> • Resultados instantáneos
          </p>
        </div>
      </div>

      {/* Roles Section */}
      <div className="relative z-10 max-w-6xl mx-auto px-8 pb-20" id="roles">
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

              {/* Background glow circle */}
              <defs>
                <filter id="spiderGlow">
                  <feGaussianBlur stdDeviation="4" result="coloredBlur" />
                  <feMerge>
                    <feMergeNode in="coloredBlur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
              </defs>

              {/* Animated polygon + fill */}
              <polygon
                points="150,40 210,130 170,200 90,200 50,130"
                fill="#00A8E8"
                stroke="#00A8E8"
                strokeWidth="3.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="spider-polygon"
                filter="url(#spiderGlow)"
              />

              {/* Animated vertices - larger */}
              {[
                { x: 150, y: 40 },
                { x: 210, y: 130 },
                { x: 170, y: 200 },
                { x: 90, y: 200 },
                { x: 50, y: 130 },
              ].map((point, i) => (
                <circle
                  key={`v-${i}`}
                  cx={point.x}
                  cy={point.y}
                  r="6"
                  fill="#00A8E8"
                  stroke="#FAFAF8"
                  strokeWidth="3"
                  className="spider-vertex"
                />
              ))}

              {/* Center core */}
              <circle
                cx="150"
                cy="150"
                r="4"
                fill="#00A8E8"
                opacity="0.8"
              />
            </svg>
          </div>
        </div>
      </div>

      {/* Roles Grid */}
        <h2 className="text-5xl font-bold text-[#0F0F0F] mb-16 text-center">
          Elige tu rol
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {roles.map((roleId) => {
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
                className="group block rounded-2xl border-2 border-[#E5E3E0] bg-white p-8 overflow-hidden hover:border-[#00A8E8] hover:shadow-xl hover:scale-105 transition-all duration-300"
              >
                {/* Accent bar */}
                <div
                  className="absolute top-0 left-0 right-0 h-1"
                  style={{ backgroundColor: accentColor }}
                />

                <h3 style={{ fontFamily: "'Crimson Text', serif" }} className="text-3xl font-bold text-[#0F0F0F] mb-2">
                  {role.name}
                </h3>
                <p className="text-sm text-[#666] mb-6">
                  Evaluación completa de competencias
                </p>

                {/* Metrics Grid */}
                <div className="grid grid-cols-3 gap-4 mb-6 pb-6 border-b border-[#E5E3E0]">
                  <div>
                    <p className="text-xs font-bold text-[#00A8E8] uppercase mb-1">Bloques</p>
                    <p className="text-2xl font-bold text-[#0F0F0F]">{blockCount}</p>
                  </div>
                  <div>
                    <p className="text-xs font-bold text-[#00A8E8] uppercase mb-1">Skills</p>
                    <p className="text-2xl font-bold text-[#0F0F0F]">{skillCount}</p>
                  </div>
                  <div>
                    <p className="text-xs font-bold text-[#00A8E8] uppercase mb-1">Preguntas</p>
                    <p className="text-2xl font-bold text-[#0F0F0F]">{role.questions.length}</p>
                  </div>
                </div>

                {/* CTA */}
                <div className="flex items-center justify-between">
                  <span className="text-sm font-semibold text-[#00A8E8] group-hover:translate-x-1 transition-transform">
                    Empezar evaluación
                  </span>
                  <span
                    className="text-2xl font-bold group-hover:translate-x-1 transition-transform"
                    style={{ color: accentColor }}
                  >
                    →
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </div>

      {/* Footer */}
      <div className="relative z-10 border-t border-[#E5E3E0] mt-20 py-12">
        <div className="max-w-6xl mx-auto px-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6">
          <p className="text-sm text-[#666]">
            Basado en <span className="font-semibold text-[#0F0F0F]">Career Path 2026</span> — framework agnóstico
          </p>
          <Link
            href="/admin"
            className="text-sm text-[#00A8E8] hover:text-[#0095c7] font-semibold transition-colors"
          >
            Editor →
          </Link>
        </div>
      </div>
    </div>
  );
}
