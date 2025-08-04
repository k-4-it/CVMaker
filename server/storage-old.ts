import { 
  users, 
  cvs, 
  userPreferences,
  type User, 
  type Cv, 
  type InsertUser, 
  type InsertCv,
  type UpsertUser,
  type UserPreferences,
  type InsertUserPreferences
} from "@shared/schema";
import { eq } from "drizzle-orm";
import { db } from "./db";

export interface IStorage {
  // User operations (mandatory for Replit Auth)
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  getUserByEmail(email: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  upsertUser(user: UpsertUser): Promise<User>;
  
  // User preferences operations
  getUserPreferences(userId: string): Promise<UserPreferences | undefined>;
  updateUserPreferences(userId: string, preferences: Partial<InsertUserPreferences>): Promise<UserPreferences>;
  
  // CV operations
  getCv(id: string): Promise<Cv | undefined>;
  getCvsByUserId(userId: string): Promise<Cv[]>;
  createCv(cv: InsertCv): Promise<Cv>;
  updateCv(id: string, updates: Partial<InsertCv>): Promise<Cv | undefined>;
  deleteCv(id: string): Promise<boolean>;
}

export class DatabaseStorage implements IStorage {
  // User operations (mandatory for Replit Auth)
  async getUser(id: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user;
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.username, username));
    return user;
  }

  async getUserByEmail(email: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.email, email));
    return user;
  }

  async createUser(userData: InsertUser): Promise<User> {
    const [user] = await db
      .insert(users)
      .values(userData)
      .returning();
    return user;
  }

  async upsertUser(userData: UpsertUser): Promise<User> {
    const [user] = await db
      .insert(users)
      .values(userData)
      .onConflictDoUpdate({
        target: users.id,
        set: {
          ...userData,
          updatedAt: new Date(),
        },
      })
      .returning();
    return user;
  }

  // User preferences operations
  async getUserPreferences(userId: string): Promise<UserPreferences | undefined> {
    const [preferences] = await db
      .select()
      .from(userPreferences)
      .where(eq(userPreferences.userId, userId));
    return preferences;
  }

  async updateUserPreferences(userId: string, preferences: Partial<InsertUserPreferences>): Promise<UserPreferences> {
    const [result] = await db
      .insert(userPreferences)
      .values({ userId, ...preferences })
      .onConflictDoUpdate({
        target: userPreferences.userId,
        set: {
          ...preferences,
          updatedAt: new Date(),
        },
      })
      .returning();
    return result;
  }

  // CV operations
  async getCv(id: string): Promise<Cv | undefined> {
    const [cv] = await db.select().from(cvs).where(eq(cvs.id, id));
    return cv;
  }

  async getCvsByUserId(userId: string): Promise<Cv[]> {
    return await db.select().from(cvs).where(eq(cvs.userId, userId));
  }

  async createCv(cv: InsertCv): Promise<Cv> {
    const [newCv] = await db.insert(cvs).values(cv).returning();
    return newCv;
  }

  async updateCv(id: string, updates: Partial<InsertCv>): Promise<Cv | undefined> {
    const [updatedCv] = await db
      .update(cvs)
      .set({ ...updates, updatedAt: new Date() })
      .where(eq(cvs.id, id))
      .returning();
    
    return updatedCv;
  }

  async deleteCv(id: string): Promise<boolean> {
    const result = await db.delete(cvs).where(eq(cvs.id, id));
    return result.rowCount > 0;
  }
}

export const storage = new DatabaseStorage();
