import { sql } from "drizzle-orm";
import { pgTable, text, varchar, integer, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
});

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;

// 책 판매 등록 테이블
export const bookListings = pgTable("book_listings", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  title: text("title").notNull(),
  price: integer("price").notNull(),
  name: text("name").notNull(),
  email: text("email").notNull(),
  department: text("department").notNull(),
  studentId: text("student_id").notNull(),
  phone: text("phone").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const insertBookListingSchema = createInsertSchema(bookListings).omit({
  id: true,
  createdAt: true,
});

export type InsertBookListing = z.infer<typeof insertBookListingSchema>;
export type BookListing = typeof bookListings.$inferSelect;

// 광고 신청 테이블
export const adRequests = pgTable("ad_requests", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  companyName: text("company_name").notNull(),
  ceoName: text("ceo_name").notNull(),
  phone: text("phone").notNull(),
  email: text("email").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const insertAdRequestSchema = createInsertSchema(adRequests).omit({
  id: true,
  createdAt: true,
});

export type InsertAdRequest = z.infer<typeof insertAdRequestSchema>;
export type AdRequest = typeof adRequests.$inferSelect;
