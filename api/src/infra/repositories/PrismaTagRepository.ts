import { TagRepository, TagData } from "../../domain/TagRepository";
import { prisma } from "../prisma";

export class PrismaTagRepository implements TagRepository {
  async findByUserId(userId: string): Promise<TagData[]> {
    const tags = await prisma.tag.findMany({
      where: {
        transactions: {
          some: {
            account: { userId },
          },
        },
      },
      orderBy: { name: "asc" },
    });

    return tags.map(t => ({
      id: t.id,
      name: t.name,
    }));
  }
}
