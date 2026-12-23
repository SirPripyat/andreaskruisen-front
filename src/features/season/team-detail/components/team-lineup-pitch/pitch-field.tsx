import { PITCH_HEIGHT, PITCH_WIDTH } from './pitch-dimensions';

const MARGIN = 10;
const PLAY_WIDTH = PITCH_WIDTH - MARGIN * 2;
const PLAY_HEIGHT = PITCH_HEIGHT - MARGIN * 2;
const CENTER_X = PITCH_WIDTH / 2;

// Proporções herdadas do desenho original (canvas 500x700) — manter aqui
// garante que a marcação do campo continua correta se PITCH_WIDTH/HEIGHT mudar.
const GOAL_BOX_WIDTH = PLAY_WIDTH * (220 / 480);
const GOAL_BOX_HEIGHT = PLAY_HEIGHT * (90 / 680);
const SIX_YARD_WIDTH = PLAY_WIDTH * (120 / 480);
const SIX_YARD_HEIGHT = PLAY_HEIGHT * (36 / 680);
const CIRCLE_RADIUS = PLAY_WIDTH * (55 / 480);
const PENALTY_SPOT_OFFSET = PLAY_HEIGHT * (70 / 680);
const CORNER_RADIUS = 12;

const GOAL_BOX_X = CENTER_X - GOAL_BOX_WIDTH / 2;
const SIX_YARD_X = CENTER_X - SIX_YARD_WIDTH / 2;
// Meia-lua: só o trecho do círculo (raio do círculo central) que sobra fora
// da grande área — corda de 70% do raio, saliência de ~30% do raio.
const ARC_HALF_WIDTH = CIRCLE_RADIUS * 0.7;

const TOP_GOAL_BOX_BOTTOM = MARGIN + GOAL_BOX_HEIGHT;

const STRIPE_ROWS = [0, 1, 2, 3, 4, 5, 6];

type PitchFieldTone = 'default' | 'dark';

type PitchFieldProps = {
  // dark: gramado chapado e linhas discretas (detalhe do time no desktop).
  tone?: PitchFieldTone;
  // Altura do desenho (viewBox). Mais alto que PITCH_HEIGHT estica só o
  // comprimento do campo — áreas e círculo central mantêm o tamanho, pra
  // não deformar quando o campo cresce pra caber os reservas.
  height?: number;
};

export const PitchField = ({
  tone = 'default',
  height = PITCH_HEIGHT,
}: PitchFieldProps) => {
  const isDark = tone === 'dark';
  const playHeight = height - MARGIN * 2;
  const centerY = MARGIN + playHeight / 2;
  const bottomGoalBoxTop = height - MARGIN - GOAL_BOX_HEIGHT;
  const stripeHeight = height / STRIPE_ROWS.length;

  return (
    <>
      <defs>
        <linearGradient id="pitch-turf" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#2d6b43" />
          <stop offset="0.55" stopColor="#1f5234" />
          <stop offset="1" stopColor="#123420" />
        </linearGradient>
      </defs>

      <rect
        width={PITCH_WIDTH}
        height={height}
        fill={isDark ? '#12251b' : 'url(#pitch-turf)'}
      />
      {STRIPE_ROWS.map((row) => (
        <rect
          key={row}
          x={0}
          y={row * stripeHeight}
          width={PITCH_WIDTH}
          height={stripeHeight}
          className={
            row % 2 === 0
              ? isDark
                ? 'fill-white/[0.025]'
                : 'fill-white/5'
              : 'fill-transparent'
          }
        />
      ))}
      <g
        className={isDark ? 'stroke-white/15' : 'stroke-white/40'}
        strokeWidth={2}
        fill="none"
      >
        <rect x={MARGIN} y={MARGIN} width={PLAY_WIDTH} height={playHeight} />
        <line x1={MARGIN} y1={centerY} x2={PITCH_WIDTH - MARGIN} y2={centerY} />
        <circle cx={CENTER_X} cy={centerY} r={CIRCLE_RADIUS} />
        <circle
          cx={CENTER_X}
          cy={centerY}
          r={2.5}
          className="fill-white/40"
          stroke="none"
        />

        {/* Grande área, pequena área e meia-lua do gol de cima */}
        <rect
          x={GOAL_BOX_X}
          y={MARGIN}
          width={GOAL_BOX_WIDTH}
          height={GOAL_BOX_HEIGHT}
        />
        <rect
          x={SIX_YARD_X}
          y={MARGIN}
          width={SIX_YARD_WIDTH}
          height={SIX_YARD_HEIGHT}
        />
        <path
          d={`M ${CENTER_X - ARC_HALF_WIDTH} ${TOP_GOAL_BOX_BOTTOM} A ${CIRCLE_RADIUS} ${CIRCLE_RADIUS} 0 0 0 ${CENTER_X + ARC_HALF_WIDTH} ${TOP_GOAL_BOX_BOTTOM}`}
        />
        <circle
          cx={CENTER_X}
          cy={MARGIN + PENALTY_SPOT_OFFSET}
          r={2.5}
          className="fill-white/40"
          stroke="none"
        />

        {/* Grande área, pequena área e meia-lua do gol de baixo */}
        <rect
          x={GOAL_BOX_X}
          y={bottomGoalBoxTop}
          width={GOAL_BOX_WIDTH}
          height={GOAL_BOX_HEIGHT}
        />
        <rect
          x={SIX_YARD_X}
          y={height - MARGIN - SIX_YARD_HEIGHT}
          width={SIX_YARD_WIDTH}
          height={SIX_YARD_HEIGHT}
        />
        <path
          d={`M ${CENTER_X - ARC_HALF_WIDTH} ${bottomGoalBoxTop} A ${CIRCLE_RADIUS} ${CIRCLE_RADIUS} 0 0 1 ${CENTER_X + ARC_HALF_WIDTH} ${bottomGoalBoxTop}`}
        />
        <circle
          cx={CENTER_X}
          cy={height - MARGIN - PENALTY_SPOT_OFFSET}
          r={2.5}
          className="fill-white/40"
          stroke="none"
        />

        {/* Escanteios */}
        <path
          d={`M ${MARGIN} ${MARGIN + CORNER_RADIUS} A ${CORNER_RADIUS} ${CORNER_RADIUS} 0 0 1 ${MARGIN + CORNER_RADIUS} ${MARGIN}`}
        />
        <path
          d={`M ${PITCH_WIDTH - MARGIN - CORNER_RADIUS} ${MARGIN} A ${CORNER_RADIUS} ${CORNER_RADIUS} 0 0 1 ${PITCH_WIDTH - MARGIN} ${MARGIN + CORNER_RADIUS}`}
        />
        <path
          d={`M ${MARGIN + CORNER_RADIUS} ${height - MARGIN} A ${CORNER_RADIUS} ${CORNER_RADIUS} 0 0 1 ${MARGIN} ${height - MARGIN - CORNER_RADIUS}`}
        />
        <path
          d={`M ${PITCH_WIDTH - MARGIN} ${height - MARGIN - CORNER_RADIUS} A ${CORNER_RADIUS} ${CORNER_RADIUS} 0 0 1 ${PITCH_WIDTH - MARGIN - CORNER_RADIUS} ${height - MARGIN}`}
        />
      </g>
    </>
  );
};
