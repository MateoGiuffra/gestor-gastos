export interface TagData {
  id: string;
  name: string;
}

export interface TagRepository {
  findByUserId(userId: string): Promise<TagData[]>;
}
