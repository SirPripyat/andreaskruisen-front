import type { RadarKey } from '@/features/season/players';
import { cn } from '@/lib';
import { COMPARE_SLOT_STYLES } from '../utils';

const CENTER = 190;
const MAX_RADIUS = 120;
const LABEL_RADIUS = 130;
const RINGS = [20, 40, 60, 80, 100];

const AXES: { key: RadarKey; label: string; shortLabel: string }[] = [
  { key: 'pac', label: 'Ritmo', shortLabel: 'Ritmo' },
  { key: 'sho', label: 'Finalização', shortLabel: 'Final.' },
  { key: 'pas', label: 'Passe', shortLabel: 'Passe' },
  { key: 'dri', label: 'Drible', shortLabel: 'Drible' },
  { key: 'def', label: 'Defesa', shortLabel: 'Defesa' },
  { key: 'phy', label: 'Físico', shortLabel: 'Físico' },
];

const point = (index: number, radius: number) => {
  const rad = (index * 60 * Math.PI) / 180;

  return {
    x: CENTER + radius * Math.sin(rad),
    y: CENTER - radius * Math.cos(rad),
  };
};

const toPoints = (valueAt: (index: number) => number) =>
  AXES.map((_, index) => {
    const { x, y } = point(index, MAX_RADIUS * (valueAt(index) / 100));
    return `${x.toFixed(1)},${y.toFixed(1)}`;
  }).join(' ');

type PlayerCompareRadarProps = {
  series: Record<RadarKey, number>[];
  // Rótulos maiores e abreviados para telas estreitas.
  compact?: boolean;
  className?: string;
};

// Radar dos 6 grupos com um polígono por jogador, na cor e traço da vaga.
export const PlayerCompareRadar = ({
  series,
  compact = false,
  className,
}: PlayerCompareRadarProps) => (
  <svg
    viewBox={`0 0 ${CENTER * 2} ${CENTER * 2}`}
    role={'img'}
    aria-label={`Radar comparando ritmo, finalização, passe, drible, defesa e físico de ${series.length} jogadores`}
    className={cn('h-auto w-full overflow-visible', className)}
  >
    <g fill={'none'} stroke={'var(--color-border-strong)'}>
      {RINGS.map((level) => (
        <polygon
          key={level}
          points={toPoints(() => level)}
          strokeWidth={level === 100 ? 1.4 : 1}
          opacity={level === 100 ? 1 : 0.5}
        />
      ))}
      {AXES.map((axis, index) => {
        const edge = point(index, MAX_RADIUS);

        return (
          <line
            key={axis.key}
            x1={CENTER}
            y1={CENTER}
            x2={edge.x}
            y2={edge.y}
            opacity={0.5}
          />
        );
      })}
    </g>

    {series.map((values, index) => {
      const slot = COMPARE_SLOT_STYLES[index];

      return (
        <polygon
          key={slot.letter}
          points={toPoints((axisIndex) => values[AXES[axisIndex].key])}
          fill={slot.stroke}
          fillOpacity={0.12 - index * 0.02}
          stroke={slot.stroke}
          strokeWidth={compact ? 2.4 : 2.2}
          strokeDasharray={slot.dash}
          strokeLinecap={'round'}
        />
      );
    })}

    <g
      fontFamily={'var(--font-sans)'}
      fontSize={compact ? 15 : 12}
      fontWeight={600}
      fill={'var(--color-foreground)'}
    >
      {AXES.map((axis, index) => {
        const label = point(index, LABEL_RADIUS + (compact ? 14 : 20));
        const isVertical = index % 3 === 0;
        const anchor = isVertical
          ? 'middle'
          : label.x > CENTER
            ? 'start'
            : 'end';

        return (
          <text
            key={axis.key}
            x={label.x}
            y={label.y + (isVertical ? (index === 0 ? 0 : 10) : 4)}
            textAnchor={anchor}
          >
            {compact ? axis.shortLabel : axis.label}
          </text>
        );
      })}
    </g>
  </svg>
);
