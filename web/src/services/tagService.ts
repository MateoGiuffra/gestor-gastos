import { api } from './api';

export interface TagData {
  id: string;
  name: string;
}

export const tagService = {
  getTags: async (): Promise<TagData[]> => {
    const response = await api.get('/tags');
    return response.data.data || [];
  },
};
