import { z } from 'zod';
import { api, parseResponse } from '@/lib';
import { type ListTransfersQuery, transferSchema } from '../types';

export const listTransfers = (query: ListTransfersQuery = {}) =>
  api
    .get('/transfers', { params: query })
    .then(parseResponse(z.array(transferSchema)));
