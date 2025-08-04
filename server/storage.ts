import {
  cvs,
  users,
  userStats,
  transactions,
  passwordResetTokens,
  type InsertCV,
  type CV,
  type User,
  type InsertUser,
  type UpsertUser,
  type InsertUserStats,
  type UserStats,
  type InsertTransaction,
  type Transaction,
  type PasswordResetToken,
  type InsertPasswordResetToken
} from "@shared/schema";
import { db } from "./db";
import { eq, desc, sql } from "drizzle-orm";
import bcrypt from "bcrypt";

export interface IStorage {
  // User operations
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  getUserByEmail(email: string): Promise<User | undefined>;
  upsertUser(user: UpsertUser): Promise<User>;
  createUser(user: InsertUser): Promise<User>;
  updateUser(id: string, updates: Partial<InsertUser>): Promise<User | undefined>;
  verifyPassword(username: string, password: string): Promise<User | null>;
  
  // CV operations
  createCV(cv: InsertCV): Promise<CV>;
  getUserCVs(userId: string): Promise<CV[]>;
  getCVById(id: string): Promise<CV | undefined>;
  updateCV(id: string, updates: Partial<InsertCV>): Promise<CV | undefined>;
  deleteCV(id: string): Promise<boolean>;
  incrementCVDownloads(id: string): Promise<void>;
  
  // Stats operations
  getUserStats(userId: string): Promise<any>;
  
  // Transactions
  createTransaction(transaction: InsertTransaction): Promise<Transaction>;
  getUserTransactions(userId: string): Promise<Transaction[]>;
  updateTransaction(id: string, updates: Partial<InsertTransaction>): Promise<Transaction | undefined>;

  // Password Reset
  createPasswordResetToken(token: InsertPasswordResetToken): Promise<PasswordResetToken>;
  getPasswordResetToken(token: string): Promise<PasswordResetToken | undefined>;
  markPasswordResetTokenUsed(token: string): Promise<void>;
  cleanupExpiredTokens(): Promise<void>;
  updateUserPassword(userId: string, hashedPassword: string): Promise<User | undefined>;
}

export class DatabaseStorage implements IStorage {
  // User operations
  async getUser(id: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user;
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.username, username));
    return user;
  }

  async getUserByEmail(email: string): Promise<User | undefined> {
    if (!email) return undefined;
    const [user] = await db.select().from(users).where(eq(users.email, email));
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

  async createUser(userData: InsertUser): Promise<User> {
    // Hash password if provided
    if (userData.password) {
      userData.password = await bcrypt.hash(userData.password, 12);
    }

    const [user] = await db
      .insert(users)
      .values(userData)
      .returning();
    
    // Create initial user stats
    await this.upsertUserStats({
      userId: user.id,
      totalCVs: 0,
      totalDownloads: 0,
      premiumDownloads: 0,
    });

    return user;
  }

  async updateUser(id: string, updates: Partial<InsertUser>): Promise<User | undefined> {
    // Hash password if being updated
    if (updates.password) {
      updates.password = await bcrypt.hash(updates.password, 12);
    }

    const [user] = await db
      .update(users)
      .set({ ...updates, updatedAt: new Date() })
      .where(eq(users.id, id))
      .returning();
    return user;
  }

  async verifyPassword(usernameOrEmail: string, password: string): Promise<User | null> {
    // Try to find user by username first
    let user = await this.getUserByUsername(usernameOrEmail);
    
    // If not found, try to find by email
    if (!user && usernameOrEmail.includes('@')) {
      user = await this.getUserByEmail(usernameOrEmail);
    }
    
    if (!user || !user.password) {
      return null;
    }

    const isValid = await bcrypt.compare(password, user.password);
    return isValid ? user : null;
  }

  // CV operations
  async createCV(cvData: InsertCV): Promise<CV> {
    const [cv] = await db
      .insert(cvs)
      .values(cvData)
      .returning();
    
    // Update user stats would go here if needed
    
    return cv;
  }

  async getUserCVs(userId: string): Promise<CV[]> {
    return await db
      .select()
      .from(cvs)
      .where(eq(cvs.userId, userId))
      .orderBy(desc(cvs.lastModified));
  }

  async getCVById(id: string): Promise<CV | undefined> {
    const [cv] = await db
      .select()
      .from(cvs)
      .where(eq(cvs.id, id));
    return cv;
  }

  async updateCV(id: string, updates: Partial<InsertCV>): Promise<CV | undefined> {
    const [cv] = await db
      .update(cvs)
      .set({ 
        ...updates, 
        lastModified: new Date(),
        updatedAt: new Date() 
      })
      .where(eq(cvs.id, id))
      .returning();
    return cv;
  }

  async deleteCV(id: string): Promise<boolean> {
    const cv = await this.getCVById(id);
    if (!cv) return false;

    const result = await db
      .delete(cvs)
      .where(eq(cvs.id, id));
    
    // Update user stats would go here if needed

    return result.rowCount ? result.rowCount > 0 : false;
  }

  async incrementCVDownloads(id: string): Promise<void> {
    const cv = await this.getCVById(id);
    if (!cv) return;

    await db
      .update(cvs)
      .set({ 
        downloadCount: (cv.downloadCount || 0) + 1,
        updatedAt: new Date()
      })
      .where(eq(cvs.id, id));

    // Update user download stats would go here if needed
  }

  // User statistics - Real data implementation
  async getUserStats(userId: string): Promise<any> {
    try {
      // Get user's CVs count
      const userCVs = await db
        .select()
        .from(cvs)
        .where(eq(cvs.userId, userId));

      // Calculate total downloads from user's CVs
      const totalDownloads = userCVs.reduce((sum, cv) => sum + (cv.downloadCount || 0), 0);
      
      // Calculate total views from user's CVs (defaulting to downloadCount for now)
      const totalViews = userCVs.reduce((sum, cv) => sum + (cv.downloadCount || 0), 0);

      // Get last activity (last modified CV)
      const lastActivity = userCVs.length > 0 
        ? Math.max(...userCVs.map(cv => cv.lastModified ? new Date(cv.lastModified).getTime() : 0))
        : Date.now();

      return {
        totalCVs: userCVs.length,
        totalDownloads,
        totalViews,
        lastActivity: new Date(lastActivity),
        cvs: userCVs
      };
    } catch (error) {
      console.error('Error fetching user stats:', error);
      return {
        totalCVs: 0,
        totalDownloads: 0,
        totalViews: 0,
        lastActivity: new Date(),
        cvs: []
      };
    }
  }

  async upsertUserStats(statsData: InsertUserStats): Promise<UserStats> {
    const [stats] = await db
      .insert(userStats)
      .values(statsData)
      .onConflictDoUpdate({
        target: userStats.userId,
        set: {
          ...statsData,
          lastActivity: new Date(),
          updatedAt: new Date(),
        },
      })
      .returning();
    return stats;
  }

  async incrementUserStats(userId: string, field: keyof UserStats, increment: number = 1): Promise<void> {
    const currentStats = await this.getUserStats(userId);
    if (!currentStats) {
      await this.upsertUserStats({
        userId,
        totalCVs: field === 'totalCVs' ? increment : 0,
        totalDownloads: field === 'totalDownloads' ? increment : 0,
        premiumDownloads: field === 'premiumDownloads' ? increment : 0,
      });
      return;
    }

    const updateData: any = {
      lastActivity: new Date(),
      updatedAt: new Date(),
    };

    if (field === 'totalCVs') {
      updateData.totalCVs = Math.max(0, (currentStats.totalCVs || 0) + increment);
    } else if (field === 'totalDownloads') {
      updateData.totalDownloads = (currentStats.totalDownloads || 0) + increment;
    } else if (field === 'premiumDownloads') {
      updateData.premiumDownloads = (currentStats.premiumDownloads || 0) + increment;
    }

    await db
      .update(userStats)
      .set(updateData)
      .where(eq(userStats.userId, userId));
  }

  // Transactions
  async createTransaction(transactionData: InsertTransaction): Promise<Transaction> {
    const [transaction] = await db
      .insert(transactions)
      .values(transactionData)
      .returning();
    return transaction;
  }

  async getUserTransactions(userId: string): Promise<Transaction[]> {
    return await db
      .select()
      .from(transactions)
      .where(eq(transactions.userId, userId))
      .orderBy(desc(transactions.createdAt));
  }

  async updateTransaction(id: string, updates: Partial<InsertTransaction>): Promise<Transaction | undefined> {
    const [transaction] = await db
      .update(transactions)
      .set({ ...updates, updatedAt: new Date() })
      .where(eq(transactions.id, id))
      .returning();
    return transaction;
  }

  // Password Reset operations
  async createPasswordResetToken(tokenData: InsertPasswordResetToken): Promise<PasswordResetToken> {
    const [token] = await db
      .insert(passwordResetTokens)
      .values(tokenData)
      .returning();
    return token;
  }

  async getPasswordResetToken(token: string): Promise<PasswordResetToken | undefined> {
    const [resetToken] = await db
      .select()
      .from(passwordResetTokens)
      .where(eq(passwordResetTokens.token, token));
    return resetToken;
  }

  async markPasswordResetTokenUsed(token: string): Promise<void> {
    await db
      .update(passwordResetTokens)
      .set({ used: true })
      .where(eq(passwordResetTokens.token, token));
  }

  async cleanupExpiredTokens(): Promise<void> {
    await db
      .delete(passwordResetTokens)
      .where(sql`expires_at < NOW()`);
  }

  async updateUserPassword(userId: string, hashedPassword: string): Promise<User | undefined> {
    const [user] = await db
      .update(users)
      .set({ 
        password: hashedPassword,
        updatedAt: new Date()
      })
      .where(eq(users.id, userId))
      .returning();
    return user;
  }
}

export const storage = new DatabaseStorage();