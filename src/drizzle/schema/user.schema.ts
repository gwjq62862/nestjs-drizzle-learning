

import { text } from "drizzle-orm/pg-core";

import { serial } from "drizzle-orm/pg-core";
import { pgTable } from "drizzle-orm/pg-core";
import { profileInfo } from "./profileInfo.schema";
import { posts } from "./post.schema";
import { comments } from "./comment.schema";
import { gropuToUser } from "./groupRelation.schema";
import { relations } from "drizzle-orm";


export const users = pgTable('user', {
    id: serial('id').primaryKey().notNull(),
    name: text('name').notNull(),
    email: text('email').notNull().unique(),
    password: text("password").notNull(),

})

export const usersRelations = relations(users, ({ one, many }) => ({
    profileInfo: one(profileInfo),
    posts: many(posts),
    comments: many(comments),
    gropuToUser: many(gropuToUser),
}));