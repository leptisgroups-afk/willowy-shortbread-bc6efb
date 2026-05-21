import { pgTable, serial, text, boolean, integer, timestamp } from 'drizzle-orm/pg-core'

export const jobs = pgTable('jobs', {
  id: serial().primaryKey(),
  title: text('title').notNull(),
  department: text('department').notNull(),
  type: text('type').notNull().default('Full-Time'),
  location: text('location').notNull(),
  description: text('description').notNull(),
  skills: text('skills').array().notNull().default([]),
  isActive: boolean('is_active').notNull().default(true),
  displayOrder: integer('display_order').notNull().default(0),
  createdAt: timestamp('created_at').defaultNow(),
  updatedAt: timestamp('updated_at').defaultNow(),
})

export const offers = pgTable('offers', {
  id: serial().primaryKey(),
  title: text('title').notNull(),
  subtitle: text('subtitle').notNull().default(''),
  description: text('description').notNull(),
  icon: text('icon').notNull().default(''),
  color: text('color').notNull().default('#194a9a'),
  features: text('features').array().notNull().default([]),
  isActive: boolean('is_active').notNull().default(true),
  displayOrder: integer('display_order').notNull().default(0),
  createdAt: timestamp('created_at').defaultNow(),
  updatedAt: timestamp('updated_at').defaultNow(),
})

export type Job = typeof jobs.$inferSelect
export type NewJob = typeof jobs.$inferInsert
export type Offer = typeof offers.$inferSelect
export type NewOffer = typeof offers.$inferInsert
