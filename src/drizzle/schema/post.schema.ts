import { text } from "drizzle-orm/pg-core";
import { integer } from "drizzle-orm/pg-core";
import { serial } from "drizzle-orm/pg-core";
import { pgTable } from "drizzle-orm/pg-core";
import { users } from "./user.schema";
import { comments } from "./comment.schema";
import { relations } from "drizzle-orm";


export const posts=pgTable('posts',{
    id:serial('id').primaryKey().notNull(),
    title:text('title').notNull(),
    content:text('content').notNull(),
    authorId:integer('author_id').notNull().references(()=>users.id)
})

export const postsRelations = relations(posts, ({ one, many }) => ({
    author: one(users, { fields: [posts.authorId], references: [users.id] }),
    comments: many(comments),
}));