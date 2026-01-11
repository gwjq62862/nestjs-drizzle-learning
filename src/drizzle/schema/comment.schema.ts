import { text } from "drizzle-orm/pg-core";
import { integer } from "drizzle-orm/pg-core";
import { serial } from "drizzle-orm/pg-core";
import { pgTable } from "drizzle-orm/pg-core";
import { users } from "./user.schema";
import { posts } from "./post.schema";
import { relations } from "drizzle-orm";




export const comments=pgTable('comments',{
    id:serial('id').notNull().primaryKey(),
    content:text('content').notNull(),
    authorId:integer('author_id').notNull().references(()=>users.id),
    postId:integer('post_id').notNull().references(()=>posts.id),
})

export const commentsRelations = relations(comments, ({ one }) => ({
    author: one(users, { fields: [comments.authorId], references: [users.id] }),
    post: one(posts, { fields: [comments.postId], references: [posts.id] }),
}));