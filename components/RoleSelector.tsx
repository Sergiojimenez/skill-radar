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

      {/* Dynamic interactive background */}
      <div className="fixed inset-0 -z-10 overflow-hidden">
        <style>{`
          @keyframes gradientShift {
            0%, 100% { background-position: 0% 50%; }
            50% { background-position: 100% 50%; }
          }

          @keyframes float {
            0%, 100% { transform: translateY(0px) rotate(0deg); opacity: 0.08; }
            50% { transform: translateY(-40px) rotate(180deg); opacity: 0.15; }
          }

          @keyframes pulse-glow {
            0%, 100% { opacity: 0.05; }
            50% { opacity: 0.15; }
          }

          .bg-gradient-animated {
            background: linear-gradient(135deg,
              #FAFAF8 0%,
              #F0F8FF 25%,
              #FFF8F0 50%,
              #F0F8FF 75%,
              #FAFAF8 100%);
            background-size: 400% 400%;
            animation: gradientShift 15s ease-in-out infinite;
          }

          .float-shape {
            position: absolute;
            border-radius: 50%;
            animation: float 6s ease-in-out infinite;
          }

          .glow-1 {
            width: 300px; height: 300px;
            background: radial-gradient(circle, rgba(0, 168, 232, 0.1) 0%, transparent 70%);
            top: 10%; left: 10%;
            animation: pulse-glow 8s ease-in-out infinite;
          }

          .glow-2 {
            width: 400px; height: 400px;
            background: radial-gradient(circle, rgba(168, 85, 247, 0.08) 0%, transparent 70%);
            top: 50%; right: 5%;
            animation: pulse-glow 6s ease-in-out infinite;
          }

          .glow-3 {
            width: 250px; height: 250px;
            background: radial-gradient(circle, rgba(0, 168, 232, 0.08) 0%, transparent 70%);
            bottom: 10%; left: 30%;
            animation: pulse-glow 7s ease-in-out infinite;
          }
        `}</style>

        <div className="bg-gradient-animated absolute inset-0" />
        <div className="float-shape glow-1" />
        <div className="float-shape glow-2" />
        <div className="float-shape glow-3" />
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

      {/* Roles Grid */}
      <div className="relative z-10 max-w-6xl mx-auto px-8 pb-20" id="roles">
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
                className="group block rounded-2xl border-2 border-[#E5E3E0] bg-white/95 backdrop-blur-sm p-8 overflow-hidden hover:border-[#00A8E8] hover:shadow-2xl hover:scale-105 transition-all duration-300"
              >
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
