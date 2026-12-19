import { pluralize } from '@/lib';

export const countLabel = (count: number, singular: string, plural: string) =>
  `${count} ${pluralize(count, singular, plural)}`;
