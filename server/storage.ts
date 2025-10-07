// Blueprint reference: javascript_database
import { 
  users, 
  bookListings,
  adRequests,
  type User, 
  type InsertUser,
  type BookListing,
  type InsertBookListing,
  type AdRequest,
  type InsertAdRequest
} from "@shared/schema";
import { db } from "./db";
import { eq, desc } from "drizzle-orm";

export interface IStorage {
  // Users
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  // Book Listings
  getAllBookListings(): Promise<BookListing[]>;
  getBookListing(id: string): Promise<BookListing | undefined>;
  createBookListing(listing: InsertBookListing): Promise<BookListing>;
  deleteBookListing(id: string): Promise<void>;
  
  // Ad Requests
  getAllAdRequests(): Promise<AdRequest[]>;
  createAdRequest(request: InsertAdRequest): Promise<AdRequest>;
  deleteAdRequest(id: string): Promise<void>;
}

export class DatabaseStorage implements IStorage {
  // Users
  async getUser(id: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user || undefined;
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.username, username));
    return user || undefined;
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const [user] = await db
      .insert(users)
      .values(insertUser)
      .returning();
    return user;
  }
  
  // Book Listings
  async getAllBookListings(): Promise<BookListing[]> {
    return await db.select().from(bookListings).orderBy(desc(bookListings.createdAt));
  }
  
  async getBookListing(id: string): Promise<BookListing | undefined> {
    const [listing] = await db.select().from(bookListings).where(eq(bookListings.id, id));
    return listing || undefined;
  }
  
  async createBookListing(listing: InsertBookListing): Promise<BookListing> {
    const [newListing] = await db
      .insert(bookListings)
      .values(listing)
      .returning();
    return newListing;
  }
  
  async deleteBookListing(id: string): Promise<void> {
    await db.delete(bookListings).where(eq(bookListings.id, id));
  }
  
  // Ad Requests
  async getAllAdRequests(): Promise<AdRequest[]> {
    return await db.select().from(adRequests).orderBy(desc(adRequests.createdAt));
  }
  
  async createAdRequest(request: InsertAdRequest): Promise<AdRequest> {
    const [newRequest] = await db
      .insert(adRequests)
      .values(request)
      .returning();
    return newRequest;
  }
  
  async deleteAdRequest(id: string): Promise<void> {
    await db.delete(adRequests).where(eq(adRequests.id, id));
  }
}

export const storage = new DatabaseStorage();
