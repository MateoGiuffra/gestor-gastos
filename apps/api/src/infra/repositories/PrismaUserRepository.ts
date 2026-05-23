import { User } from "../../domain/User";
import { UserRepository } from "../../domain/UserRepository";
import { prisma } from "../prisma";

export class PrismaUserRepository implements UserRepository {
  async findById(id: string): Promise<User | null> {
    const user = await prisma.user.findUnique({ where: { id } });
    if (!user) return null;
    return this.mapToDomain(user);
  }

  async findByEmail(email: string): Promise<User | null> {
    const user = await prisma.user.findUnique({ where: { email } });
    if (!user) return null;
    return this.mapToDomain(user);
  }

  async findByUsername(username: string): Promise<User | null> {
    const user = await prisma.user.findUnique({ where: { username } });
    if (!user) return null;
    return this.mapToDomain(user);
  }

  async create(data: any): Promise<User> {
    const user = await prisma.user.create({
      data: {
        email: data.email,
        username: data.username,
        passwordHash: data.passwordHash,
        failedAttempts: data.failedAttempts || 0,
        lockedUntil: data.lockedUntil || null,
        accounts: {
          create: {
            name: "Principal",
            type: "CASH",
            balance: 0,
            currency: "ARS"
          }
        }
      },
    });
    return this.mapToDomain(user);
  }

  async update(user: User): Promise<User> {
    const updated = await prisma.user.update({
      where: { id: user.id },
      data: {
        failedAttempts: user.failedAttempts,
        lockedUntil: user.lockedUntil,
      },
    });
    return this.mapToDomain(updated);
  }

  private mapToDomain(raw: any): User {
    return new User({
      id: raw.id,
      email: raw.email,
      username: raw.username,
      passwordHash: raw.passwordHash,
      failedAttempts: raw.failedAttempts,
      lockedUntil: raw.lockedUntil,
      createdAt: raw.createdAt,
      updatedAt: raw.updatedAt,
    });
  }
}
