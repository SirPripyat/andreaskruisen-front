import type { AxiosResponse } from 'axios';
import { z } from 'zod';

export const parseResponse =
  <TSchema extends z.ZodType>(schema: TSchema) =>
  (res: AxiosResponse): z.output<TSchema> => {
    const result = schema.safeParse(res.data);

    if (result.success) return result.data;

    console.error(
      `[api] ${res.config.method?.toUpperCase()} ${res.config.url} — resposta fora do contrato:\n${z.prettifyError(result.error)}`,
      res.data,
    );

    throw new Error('Resposta inesperada do servidor.');
  };
