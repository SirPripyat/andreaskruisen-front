import { formatShortDate } from '@/lib';
import type { Transfer } from '../types';

const DAY_IN_MS = 86_400_000;

export type TransferDay = {
  key: string;
  title: string;
  // Data do dia ("13 de dez."); igual ao title quando não é Hoje/Ontem.
  dateLabel: string;
  transfers: Transfer[];
};

const toDayKey = (date: string) => new Date(date).toDateString();

const toDayTitle = (date: string) => {
  const today = new Date(new Date().toDateString()).getTime();
  const target = new Date(new Date(date).toDateString()).getTime();
  const diffDays = Math.round((today - target) / DAY_IN_MS);

  if (diffDays === 0) return 'Hoje';
  if (diffDays === 1) return 'Ontem';
  return formatShortDate(date);
};

// Mais recentes primeiro, uma seção por dia ("Hoje", "Ontem", "8 de dez.").
export const groupTransfersByDay = (transfers: Transfer[]): TransferDay[] => {
  const sorted = [...transfers].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime(),
  );

  const days = new Map<string, TransferDay>();

  for (const transfer of sorted) {
    const key = toDayKey(transfer.date);
    const day = days.get(key) ?? {
      key,
      title: toDayTitle(transfer.date),
      dateLabel: formatShortDate(transfer.date),
      transfers: [],
    };
    day.transfers.push(transfer);
    days.set(key, day);
  }

  return Array.from(days.values());
};
