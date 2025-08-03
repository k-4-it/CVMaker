import { type User, type InsertUser, type Cv, type InsertCv } from "@shared/schema";
import { randomUUID } from "crypto";

// modify the interface with any CRUD methods
// you might need

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  // CV operations
  getCv(id: string): Promise<Cv | undefined>;
  getCvsByUserId(userId: string): Promise<Cv[]>;
  createCv(cv: InsertCv & { userId?: string }): Promise<Cv>;
  updateCv(id: string, updates: Partial<InsertCv>): Promise<Cv | undefined>;
  deleteCv(id: string): Promise<boolean>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private cvs: Map<string, Cv>;

  constructor() {
    this.users = new Map();
    this.cvs = new Map();
  }

  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }

  async getCv(id: string): Promise<Cv | undefined> {
    return this.cvs.get(id);
  }

  async getCvsByUserId(userId: string): Promise<Cv[]> {
    return Array.from(this.cvs.values()).filter(cv => cv.userId === userId);
  }

  async createCv(cvData: InsertCv & { userId?: string }): Promise<Cv> {
    const id = randomUUID();
    const now = new Date();
    const cv: Cv = {
      ...cvData,
      id,
      userId: cvData.userId || null,
      template: cvData.template || 'classic-1',
      createdAt: now,
      updatedAt: now,
    };
    this.cvs.set(id, cv);
    return cv;
  }

  async updateCv(id: string, updates: Partial<InsertCv>): Promise<Cv | undefined> {
    const existingCv = this.cvs.get(id);
    if (!existingCv) {
      return undefined;
    }

    const updatedCv: Cv = {
      ...existingCv,
      ...updates,
      updatedAt: new Date(),
    };

    this.cvs.set(id, updatedCv);
    return updatedCv;
  }

  async deleteCv(id: string): Promise<boolean> {
    return this.cvs.delete(id);
  }
}

export const storage = new MemStorage();
