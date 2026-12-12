import { POSITION_CODES, type PositionCode } from '@/features/admin/players';
import { getPositionGroup, type PositionGroup } from '@/lib';

// 'custom' = posições escolhidas a dedo no sheet de filtros, que não batem
// com um setor inteiro; nenhum chip de setor fica ativo.
export type SectorFilterValue = 'all' | PositionGroup | 'custom';

export const SECTOR_FILTER_OPTIONS: {
  value: Exclude<SectorFilterValue, 'custom'>;
  label: string;
}[] = [
  { value: 'all', label: 'Todos' },
  { value: 'GOL', label: 'Goleiros' },
  { value: 'DEF', label: 'Defensores' },
  { value: 'MID', label: 'Meias' },
  { value: 'ATT', label: 'Atacantes' },
];

export const getSectorPositions = (group: PositionGroup): PositionCode[] =>
  POSITION_CODES.filter((code) => getPositionGroup(code) === group);

export const getSectorFilter = (
  positions: PositionCode[],
): SectorFilterValue => {
  if (positions.length === 0) return 'all';

  const match = SECTOR_FILTER_OPTIONS.find(
    ({ value }) =>
      value !== 'all' &&
      getSectorPositions(value).length === positions.length &&
      getSectorPositions(value).every((code) => positions.includes(code)),
  );

  return match?.value ?? 'custom';
};
