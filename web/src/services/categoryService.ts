import { api } from "./api";
import { CategoryType } from "../constants/categories";

export interface CreateCategoryData {
  name: string;
  type: CategoryType;
  icon?: string;
  color?: string;
}

export const categoryService = {
  getCategories: async () => {
    const response = await api.get("/categories");
    return response.data;
  },

  createCategory: async (data: CreateCategoryData) => {
    const response = await api.post("/categories", data);
    return response.data;
  },
};
