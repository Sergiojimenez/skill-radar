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

  const angleSlice = (Math.PI * 2) / numAxis;
  const points = data.map((d, i) => {
    const angle = angleSlice * i - Math.PI / 2;
    const x = centerX + radius * Math.cos(angle);
    const y = centerY + radius * Math.sin(angle);
    return { ...d, angle, x, y };
  });

  const polygonPoints = points
    .map((p) => {
      const r = (p.value / maxLevel) * radius;
      const x = centerX + r * Math.cos(p.angle);
      const y = centerY + r * Math.sin(p.angle);
      return `${x},${y}`;
    })
    .join(' ');

  const gridLevels = Array.from({ length: maxLevel }, (_, i) => i + 1);

  // Paleta unificada: teal/cyan principal
  const getColor = (index: number) => {
    const palette = [
      '#00A8E8', // teal (principal)
      '#A855F7', // purple
      '#F59E0B', // amber
      '#10B981', // emerald
    ];
    return palette[index % palette.length];
  };

  return (
    <div className="flex justify-center">
      <svg width="420" height="420" viewBox="0 0 420 420" className="drop-shadow-sm">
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
                stroke="#E5E3E0"
                strokeWidth="1"
              />
              <text
                x={centerX + r + 8}
                y={centerY - 8}
                fontSize="12"
                fill="#0F0F0F"
                fontWeight="600"
                fontFamily="Inter, sans-serif"
              >
                {level}
              </text>
            </g>
          );
        })}

        {/* Axes and labels */}
        {points.map((p, i) => (
          <g key={`axis-${i}`}>
            <line
              x1={centerX}
              y1={centerY}
              x2={p.x}
              y2={p.y}
              stroke="#E5E3E0"
              strokeWidth="1"
            />

            <text
              x={centerX + (radius + 40) * Math.cos(p.angle)}
              y={centerY + (radius + 40) * Math.sin(p.angle)}
              textAnchor="middle"
              dominantBaseline="middle"
              fontSize="14"
              fontWeight="700"
              fill="#0F0F0F"
              fontFamily="'Crimson Text', serif"
            >
              {p.name}
            </text>

            <circle
              cx={p.x}
              cy={p.y}
              r="4"
              fill={getColor(i)}
              opacity="0.7"
            />
          </g>
        ))}

        {/* User polygon */}
        {polygonPoints && (
          <>
            <polygon
              points={polygonPoints}
              fill="url(#gradientFill)"
              fillOpacity="0.2"
              stroke="url(#gradientStroke)"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
              className={animated ? 'animate-pulse' : ''}
            />

            {points.map((p, i) => {
              const r = (p.value / maxLevel) * radius;
              const x = centerX + r * Math.cos(p.angle);
              const y = centerY + r * Math.sin(p.angle);
              return (
                <circle
                  key={`vertex-${i}`}
                  cx={x}
                  cy={y}
                  r="6"
                  fill={getColor(i)}
                  stroke="#FAFAF8"
                  strokeWidth="2.5"
                  opacity="1"
                />
              );
            })}
          </>
        )}

        {/* Gradients */}
        <defs>
          <linearGradient id="gradientFill" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#00A8E8" stopOpacity="0.4" />
            <stop offset="100%" stopColor="#A855F7" stopOpacity="0.4" />
          </linearGradient>
          <linearGradient id="gradientStroke" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#00A8E8" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#A855F7" stopOpacity="0.9" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}
