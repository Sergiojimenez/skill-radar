'use client';

import { useMemo } from 'react';

interface SpiderChartProps {
  blockLevels: Record<string, number>;
  blockNames: string[];
  maxLevel?: number;
  animated?: boolean;
}

export default function SpiderChart({
  blockLevels,
  blockNames,
  maxLevel = 4,
  animated = true,
}: SpiderChartProps) {
  const data = useMemo(() => {
    return blockNames.map((name) => ({
      name,
      value: blockLevels[name] || 0,
    }));
  }, [blockNames, blockLevels]);

  const numAxis = data.length;
  const centerX = 200;
  const centerY = 200;
  const radius = 150;

  // Calcular puntos de los ejes
  const angleSlice = (Math.PI * 2) / numAxis;
  const points = data.map((d, i) => {
    const angle = angleSlice * i - Math.PI / 2;
    const x = centerX + radius * Math.cos(angle);
    const y = centerY + radius * Math.sin(angle);
    return { ...d, angle, x, y };
  });

  // Polígono del usuario (con su valor)
  const polygonPoints = points
    .map((p) => {
      const r = (p.value / maxLevel) * radius;
      const x = centerX + r * Math.cos(p.angle);
      const y = centerY + r * Math.sin(p.angle);
      return `${x},${y}`;
    })
    .join(' ');

  // Grillas de nivel (círculos)
  const gridLevels = Array.from({ length: maxLevel }, (_, i) => i + 1);

  // Colores: gradient por bloque
  const colors = [
    '#ec4899', // pink
    '#8b5cf6', // purple
    '#3b82f6', // blue
    '#06b6d4', // cyan
    '#10b981', // emerald
    '#f59e0b', // amber
  ];

  const getColor = (index: number) => colors[index % colors.length];

  return (
    <div className="flex justify-center">
      <svg width="420" height="420" viewBox="0 0 420 420" className="drop-shadow-xl">
        {/* Background circle */}
        <circle cx={centerX} cy={centerY} r={radius + 10} fill="rgba(255,255,255,0.02)" />

        {/* Grid levels */}
        {gridLevels.map((level) => {
          const r = (level / maxLevel) * radius;
          return (
            <g key={`grid-${level}`}>
              <circle
                cx={centerX}
                cy={centerY}
                r={r}
                fill="none"
                stroke="rgba(255,255,255,0.1)"
                strokeWidth="1"
                strokeDasharray="4,4"
              />
              <text
                x={centerX + r + 5}
                y={centerY - 5}
                fontSize="11"
                fill="rgba(255,255,255,0.3)"
                fontWeight="600"
              >
                {level}
              </text>
            </g>
          );
        })}

        {/* Axes and labels */}
        {points.map((p, i) => (
          <g key={`axis-${i}`}>
            {/* Axis line */}
            <line
              x1={centerX}
              y1={centerY}
              x2={p.x}
              y2={p.y}
              stroke="rgba(255,255,255,0.15)"
              strokeWidth="1"
            />

            {/* Label */}
            <text
              x={centerX + (radius + 35) * Math.cos(p.angle)}
              y={centerY + (radius + 35) * Math.sin(p.angle)}
              textAnchor="middle"
              dominantBaseline="middle"
              fontSize="13"
              fontWeight="700"
              fill="rgba(255,255,255,0.9)"
            >
              {p.name}
            </text>

            {/* Vertex circle */}
            <circle
              cx={p.x}
              cy={p.y}
              r="4"
              fill={getColor(i)}
              opacity="0.6"
            />
          </g>
        ))}

        {/* User polygon */}
        {polygonPoints && (
          <>
            <polygon
              points={polygonPoints}
              fill="url(#gradientFill)"
              fillOpacity={animated ? 0.25 : 0.2}
              stroke={`url(#gradientStroke)`}
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              className={animated ? 'animate-pulse' : ''}
            />

            {/* Vertices on polygon */}
            {points.map((p, i) => {
              const r = (p.value / maxLevel) * radius;
              const x = centerX + r * Math.cos(p.angle);
              const y = centerY + r * Math.sin(p.angle);
              return (
                <circle
                  key={`vertex-${i}`}
                  cx={x}
                  cy={y}
                  r="5"
                  fill={getColor(i)}
                  stroke="white"
                  strokeWidth="2"
                  opacity="0.9"
                />
              );
            })}
          </>
        )}

        {/* Gradients */}
        <defs>
          <linearGradient id="gradientFill" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#ec4899" stopOpacity="1" />
            <stop offset="100%" stopColor="#8b5cf6" stopOpacity="1" />
          </linearGradient>
          <linearGradient id="gradientStroke" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#ec4899" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#8b5cf6" stopOpacity="0.8" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}
