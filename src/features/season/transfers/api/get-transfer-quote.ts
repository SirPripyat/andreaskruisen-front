import { api, parseResponse } from '@/lib';
import { type TransferQuoteQuery, transferQuoteSchema } from '../types';

export const getTransferQuote = (query: TransferQuoteQuery) =>
  api
    .get('/transfers/quote', { params: query })
    .then(parseResponse(transferQuoteSchema));
