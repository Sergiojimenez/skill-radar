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
    <div className="min-h-screen bg-[#FAFAF8] overflow-hidden relative">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Crimson+Text:wght@400;600;700&family=Inter:wght@400;500;600;700&display=swap');

        * {
          font-family: 'Inter', system-ui, sans-serif;
        }
        h1, h2, h3, h4, h5, h6 {
          font-family: 'Crimson Text', Georgia, serif;
        }

        @keyframes gradientShift {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }

        @keyframes floatGlow {
          0%, 100% { transform: translateY(0) scale(1); opacity: 0.12; }
          50% { transform: translateY(-30px) scale(1.1); opacity: 0.2; }
        }

        @keyframes orbit {
          0% { transform: translate(0, 0) rotate(0deg); }
          100% { transform: translate(0, 0) rotate(360deg); }
        }

        @keyframes pulse-node {
          0%, 100% { r: 3; opacity: 0.4; }
          50% { r: 4; opacity: 0.7; }
        }

        @keyframes drift-1 {
          0%, 100% { transform: translate(0, 0); }
          33% { transform: translate(15px, -20px); }
          66% { transform: translate(-10px, 15px); }
        }

        @keyframes drift-2 {
          0%, 100% { transform: translate(0, 0); }
          33% { transform: translate(-12px, 18px); }
          66% { transform: translate(20px, -10px); }
        }

        @keyframes drift-3 {
          0%, 100% { transform: translate(0, 0); }
          33% { transform: translate(18px, 12px); }
          66% { transform: translate(-15px, -20px); }
        }

        .animated-bg {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          z-index: 0;
          background: linear-gradient(-45deg, #FAFAF8, #F0F8FF, #FFF8F0, #F0F8FF);
          background-size: 400% 400%;
          animation: gradientShift 12s ease infinite;
          pointer-events: none;
        }

        .glow-orb {
          position: absolute;
          border-radius: 50%;
          filter: blur(40px);
          pointer-events: none;
          animation: floatGlow 8s ease-in-out infinite;
        }

        .orb-1 {
          width: 280px;
          height: 280px;
          background: radial-gradient(circle, rgba(0, 168, 232, 0.25), transparent);
          top: 15%;
          left: 5%;
          animation-delay: 0s;
        }

        .orb-2 {
          width: 350px;
          height: 350px;
          background: radial-gradient(circle, rgba(168, 85, 247, 0.2), transparent);
          top: 45%;
          right: 10%;
          animation-delay: 2s;
        }

        .orb-3 {
          width: 300px;
          height: 300px;
          background: radial-gradient(circle, rgba(0, 168, 232, 0.15), transparent);
          bottom: 15%;
          left: 25%;
          animation-delay: 4s;
        }

        /* Network particles */
        .network-layer {
          position: absolute;
          inset: 0;
        }

        svg {
          width: 100%;
          height: 100%;
        }

        .node {
          animation: pulse-node 3s ease-in-out infinite;
          transform-origin: center;
        }

        /* Stagger pulse */
        .node:nth-child(1) { animation-delay: 0s; }
        .node:nth-child(2) { animation-delay: 0.3s; }
        .node:nth-child(3) { animation-delay: 0.6s; }
        .node:nth-child(4) { animation-delay: 0.9s; }
        .node:nth-child(5) { animation-delay: 1.2s; }

        /* Add drift movement */
        #node-1 { animation: pulse-node 3s ease-in-out infinite, drift-1 8s ease-in-out infinite; }
        #node-2 { animation: pulse-node 3s ease-in-out infinite, drift-2 9s ease-in-out infinite; animation-delay: 0.3s, 0.5s; }
        #node-3 { animation: pulse-node 3s ease-in-out infinite, drift-3 10s ease-in-out infinite; animation-delay: 0.6s, 1s; }
        #node-4 { animation: pulse-node 3s ease-in-out infinite, drift-1 11s ease-in-out infinite; animation-delay: 0.9s, 1.5s; }
        #node-5 { animation: pulse-node 3s ease-in-out infinite, drift-2 12s ease-in-out infinite; animation-delay: 1.2s, 2s; }
        #node-6 { animation: pulse-node 3s ease-in-out infinite, drift-3 8.5s ease-in-out infinite; animation-delay: 0s, 0.7s; }
        #node-7 { animation: pulse-node 3s ease-in-out infinite, drift-1 9.5s ease-in-out infinite; animation-delay: 0.3s, 1.2s; }
        #node-8 { animation: pulse-node 3s ease-in-out infinite, drift-2 10.5s ease-in-out infinite; animation-delay: 0.6s, 1.8s; }
        #node-9 { animation: pulse-node 3s ease-in-out infinite, drift-3 11.5s ease-in-out infinite; animation-delay: 0.9s, 2.3s; }

        .connection {
          stroke: url(#gradient-line);
          stroke-width: 1;
          opacity: 0.25;
          animation: connection-pulse 4s ease-in-out infinite;
        }

        @keyframes connection-pulse {
          0%, 100% { opacity: 0.15; }
          50% { opacity: 0.35; }
        }
      `}</style>

      {/* Animated background */}
      <div className="animated-bg">
        <div className="glow-orb orb-1" />
        <div className="glow-orb orb-2" />
        <div className="glow-orb orb-3" />

        {/* Network particles */}
        <div className="network-layer">
          <svg viewBox="0 0 1200 800" preserveAspectRatio="xMidYMid slice">
            <defs>
              <linearGradient id="gradient-line" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#00A8E8" stopOpacity="0.4" />
                <stop offset="100%" stopColor="#A855F7" stopOpacity="0.4" />
              </linearGradient>
            </defs>

            {/* Network group - top cluster with drift-1 */}
            <g id="network-top" style={{ animation: 'drift-1 8s ease-in-out infinite' }}>
              <line x1="150" y1="100" x2="350" y2="250" className="connection" />
              <line x1="350" y1="250" x2="600" y2="150" className="connection" />
              <line x1="600" y1="150" x2="800" y2="400" className="connection" />
              <line x1="800" y1="400" x2="950" y2="200" className="connection" />
              <line x1="950" y1="200" x2="600" y2="150" className="connection" />
              <line x1="150" y1="100" x2="600" y2="150" className="connection" />
              <line x1="350" y1="250" x2="800" y2="400" className="connection" />

              <circle id="node-1" cx="150" cy="100" r="4" fill="#00A8E8" className="node" style={{ animation: 'pulse-node 3s ease-in-out infinite' }} />
              <circle id="node-2" cx="350" cy="250" r="4" fill="#A855F7" className="node" style={{ animation: 'pulse-node 3s ease-in-out infinite 0.3s' }} />
              <circle id="node-3" cx="600" cy="150" r="4" fill="#00A8E8" className="node" style={{ animation: 'pulse-node 3s ease-in-out infinite 0.6s' }} />
              <circle id="node-4" cx="800" cy="400" r="4" fill="#A855F7" className="node" style={{ animation: 'pulse-node 3s ease-in-out infinite 0.9s' }} />
              <circle id="node-5" cx="950" cy="200" r="4" fill="#00A8E8" className="node" style={{ animation: 'pulse-node 3s ease-in-out infinite 1.2s' }} />
            </g>

            {/* Network group - bottom cluster with drift-2 */}
            <g id="network-bottom" style={{ animation: 'drift-2 9s ease-in-out infinite' }}>
              <line x1="200" y1="650" x2="500" y2="550" className="connection" />
              <line x1="500" y1="550" x2="750" y2="700" className="connection" />
              <line x1="750" y1="700" x2="950" y2="550" className="connection" />
              <line x1="950" y1="550" x2="500" y2="550" className="connection" />
              <line x1="200" y1="650" x2="750" y2="700" className="connection" />

              <circle id="node-6" cx="200" cy="650" r="4" fill="#A855F7" className="node" style={{ animation: 'pulse-node 3s ease-in-out infinite' }} />
              <circle id="node-7" cx="500" cy="550" r="4" fill="#00A8E8" className="node" style={{ animation: 'pulse-node 3s ease-in-out infinite 0.3s' }} />
              <circle id="node-8" cx="750" cy="700" r="4" fill="#A855F7" className="node" style={{ animation: 'pulse-node 3s ease-in-out infinite 0.6s' }} />
              <circle id="node-9" cx="950" cy="550" r="4" fill="#00A8E8" className="node" style={{ animation: 'pulse-node 3s ease-in-out infinite 0.9s' }} />
            </g>
          </svg>
        </div>
      </div>

      {/* Hero Section - Centered */}
      <div className="relative z-10 min-h-screen flex items-center justify-center px-8" style={{ zIndex: 10 }}>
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
      <div className="relative max-w-6xl mx-auto px-8 pb-20" style={{ zIndex: 10 }} id="roles">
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
      <div className="relative border-t border-[#E5E3E0] mt-20 py-12" style={{ zIndex: 10 }}>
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
