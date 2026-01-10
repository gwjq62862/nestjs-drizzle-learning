import { text } from "drizzle-orm/pg-core";
import { integer } from "drizzle-orm/pg-core";
import { serial } from "drizzle-orm/pg-core";
import { pgTable } from "drizzle-orm/pg-core";
import { users } from "./user.schema";
import { posts } from "./post.schema";




export const comments=pgTable('comments',{
    id:serial('id').notNull().primaryKey(),
    content:text('content').notNull(),
    authorId:integer('author_id').notNull().references(()=>users.id),
    postId:integer('post_id').notNull().references(()=>posts.id),
})