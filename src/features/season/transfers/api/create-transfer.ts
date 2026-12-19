import { api, parseResponse } from '@/lib';
import { type CreateTransferPayload, createdTransferSchema } from '../types';

export const createTransfer = (payload: CreateTransferPayload) =>
  api.post('/transfers', payload).then(parseResponse(createdTransferSchema));
