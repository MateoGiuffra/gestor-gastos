import { api } from './api';

export interface SubeUploadResult {
  created: number;
  skipped: number;
  warnings: string[];
  transactions: {
    id: string;
    amount: number;
    date: string;
    description: string;
  }[];
}

export const subeService = {
  uploadPdf: async (file: File, accountId: string): Promise<SubeUploadResult> => {
    const formData = new FormData();
    formData.append('file', file);
    formData.append('accountId', accountId);

    const response = await api.post('/sube/upload', formData);
    return response.data.data;
  },
};
