import { User } from "./User";

export interface UserRepository {
  findById(id: string): Promise<User | null>;
  findByEmail(email: string): Promise<User | null>;
  findByUsername(username: string): Promise<User | null>;
  create(user: Omit<User, "id" | "createdAt" | "updatedAt" | "isLocked" | "toJSON">): Promise<User>;
  update(user: User): Promise<User>;
}
