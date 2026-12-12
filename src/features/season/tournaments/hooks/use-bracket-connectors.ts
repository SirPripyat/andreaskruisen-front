import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from 'react';
import type { BracketRound } from '../types';

// Card desenhado em cada vaga de cada rodada, indexado pela posição da vaga
// (bye não é desenhado, então a vaga fica sem card).
type CardsByRound = (HTMLDivElement | undefined)[][];

// Casa adjacente (ver advanceKnockoutRound no back): o vencedor da vaga 2i
// e o da 2i+1 de uma rodada se enfrentam na vaga i da rodada seguinte.
// É essa regra que desenha as linhas do chaveamento abaixo — vaga de bye
// não tem card, então a linha sai só do confronto que foi desenhado.
const buildConnectorPaths = (
  container: HTMLDivElement,
  cardsByRound: CardsByRound,
): string[] => {
  const containerBox = container.getBoundingClientRect();
  const centerY = (box: DOMRect) => box.top + box.height / 2 - containerBox.top;
  const paths: string[] = [];

  for (let round = 0; round < cardsByRound.length - 1; round++) {
    const currentCards = cardsByRound[round];
    const nextCards = cardsByRound[round + 1];

    nextCards.forEach((target, index) => {
      if (!target) return;

      const sources = [currentCards[index * 2], currentCards[index * 2 + 1]]
        .filter((el): el is HTMLDivElement => !!el)
        .map((el) => el.getBoundingClientRect());
      if (sources.length === 0) return;

      const targetBox = target.getBoundingClientRect();
      const x1 =
        Math.max(...sources.map((box) => box.right)) - containerBox.left;
      const x2 = targetBox.left - containerBox.left;
      const y2 = centerY(targetBox);
      const midX = x1 + (x2 - x1) / 2;
      const ys = [...sources.map(centerY), y2];

      for (const box of sources)
        paths.push(
          `M${box.right - containerBox.left} ${centerY(box)} H${midX}`,
        );
      paths.push(`M${midX} ${Math.min(...ys)} V${Math.max(...ys)}`);
      paths.push(`M${midX} ${y2} H${x2}`);
    });
  }

  return paths;
};

// Mede as posições dos cards via DOM (bracket não tem como saber a posição
// deles por dados) e desenha as linhas de conexão entre as rodadas.
export const useBracketConnectors = (rounds: BracketRound[]) => {
  const containerRef = useRef<HTMLDivElement>(null);

  const cardRefsByRound = useRef<Map<string, HTMLDivElement>[]>([]);

  const [paths, setPaths] = useState<string[]>([]);
  const [svgSize, setSvgSize] = useState({ width: 0, height: 0 });

  const recomputePaths = useCallback(() => {
    const container = containerRef.current;
    if (!container) return;

    const cardsByRound = rounds.map((round, roundIndex) =>
      round.slots.map((slot) =>
        cardRefsByRound.current[roundIndex]?.get(slot.key),
      ),
    );

    setPaths(buildConnectorPaths(container, cardsByRound));
    const box = container.getBoundingClientRect();
    setSvgSize({ width: box.width, height: box.height });
  }, [rounds]);

  useLayoutEffect(() => {
    recomputePaths();
  }, [recomputePaths]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const observer = new ResizeObserver(() => recomputePaths());
    observer.observe(container);
    window.addEventListener('resize', recomputePaths);

    return () => {
      observer.disconnect();
      window.removeEventListener('resize', recomputePaths);
    };
  }, [recomputePaths]);

  const registerCardRef = useCallback(
    (roundIndex: number, slotKey: string) => (el: HTMLDivElement | null) => {
      if (!cardRefsByRound.current[roundIndex])
        cardRefsByRound.current[roundIndex] = new Map();

      const refsForRound = cardRefsByRound.current[roundIndex];

      if (el) refsForRound.set(slotKey, el);
      else refsForRound.delete(slotKey);
    },
    [],
  );

  return { containerRef, paths, svgSize, registerCardRef };
};
