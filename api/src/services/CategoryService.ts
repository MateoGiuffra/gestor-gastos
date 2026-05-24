import { CategoryRepository, CategoryData } from "../domain/CategoryRepository";
import { CreateCategoryInput } from "../domain/CategoryValidation";
import { CategoryAlreadyExistsException } from "../domain/exceptions/DomainExceptions";

export class CategoryService {
  constructor(private readonly categoryRepository: CategoryRepository) {}

  async getCategories(userId: string): Promise<CategoryData[]> {
    return this.categoryRepository.findByUser(userId);
  }

  async createCategory(userId: string, data: CreateCategoryInput): Promise<CategoryData> {
    const existing = await this.categoryRepository.findByNameAndType(data.name, data.type, userId);
    
    if (existing) {
      throw new CategoryAlreadyExistsException(data.name);
    }

    return this.categoryRepository.create({
      ...data,
      userId,
    });
  }
}
