import { CategoryType } from "@prisma/client";
import { CategoryRepository, CategoryData, CreateCategoryData } from "../../domain/CategoryRepository";
import { prisma } from "../prisma";

export class PrismaCategoryRepository implements CategoryRepository {
  async findByUser(userId: string): Promise<CategoryData[]> {
    return prisma.category.findMany({
      where: {
        OR: [
          { userId },
          { userId: null },
        ],
      },
      orderBy: {
        name: 'asc',
      },
    }) as Promise<CategoryData[]>;
  }

  async create(data: CreateCategoryData): Promise<CategoryData> {
    return prisma.category.create({
      data: {
        name: data.name,
        type: data.type,
        icon: data.icon,
        color: data.color,
        userId: data.userId,
      },
    }) as Promise<CategoryData>;
  }

  async findByNameAndType(name: string, type: CategoryType, userId: string): Promise<CategoryData | null> {
    return prisma.category.findUnique({
      where: {
        name_type_userId: {
          name,
          type,
          userId,
        },
      },
    }) as Promise<CategoryData | null>;
  }
}
