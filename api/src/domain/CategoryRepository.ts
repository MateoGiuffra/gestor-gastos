import { CategoryType } from "@prisma/client";

export interface CategoryData {
  id: string;
  name: string;
  type: CategoryType;
  icon: string | null;
  color: string | null;
  userId: string | null;
  createdAt: Date;
  updatedAt: Date;
}

export interface CreateCategoryData {
  name: string;
  type: CategoryType;
  icon?: string;
  color?: string;
  userId: string;
}

export interface CategoryRepository {
  findByUser(userId: string): Promise<CategoryData[]>;
  create(data: CreateCategoryData): Promise<CategoryData>;
  findByNameAndType(name: string, type: CategoryType, userId: string): Promise<CategoryData | null>;
}
