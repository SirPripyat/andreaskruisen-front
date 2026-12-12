import { api, parseResponse } from '@/lib';
import { type GetDashboardResponse, getDashboardSchema } from '../types';

export const getMeDashboard = (): Promise<GetDashboardResponse> =>
  api.get(`/me/dashboard`).then(parseResponse(getDashboardSchema));
