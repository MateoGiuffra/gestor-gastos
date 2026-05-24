import { api } from './api';

export interface RideImportResult {
  created: number;
  skipped: number;
  transactions: Array<{
    id: string;
    status: 'created' | 'skipped';
    transactionId?: string;
  }>;
}

export const rideService = {
  importRides: async (accountId: string, dateRange?: { from: string; to: string }): Promise<RideImportResult> => {
    const response = await api.post('/rides', { accountId, ...dateRange });
    return response.data.data;
  },
};
