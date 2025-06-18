import {
    pgTable,
    uuid,
    varchar,
    text, 
    timestamp,
    boolean,
    integer,
} from "drizzle-orm/pg-core"

import { relations } from "drizzle-orm"

import {createInsertSchema, createSelectSchema} from "drizzle-zod"

export const users = pgTable('users', {
    id: uuid("id").primaryKey().defaultRandom(),
    email: varchar('email', {length:255}).notNull().unique(),
    username: varchar('username').notNull().unique(),
    password: varchar('password', {length:255}).notNull(),
    firstName : varchar("first_name", {length:50}),
    lastName : varchar("last_name", {length:50}),
    createdAt : timestamp("created_at").defaultNow().notNull(),
    updatedAt : timestamp("upadted_at").defaultNow().notNull()
})
