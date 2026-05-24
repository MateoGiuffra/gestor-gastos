import { TagData, TagRepository } from "../domain/TagRepository";

export class TagService {
  constructor(private readonly tagRepository: TagRepository) {}

  async getTags(userId: string): Promise<TagData[]> {
    return this.tagRepository.findByUserId(userId);
  }
}
