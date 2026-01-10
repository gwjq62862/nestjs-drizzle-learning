import { text } from "drizzle-orm/pg-core";
import { integer } from "drizzle-orm/pg-core";
import { serial } from "drizzle-orm/pg-core";
import { pgTable } from "drizzle-orm/pg-core";
import { users } from "./user.schema";


export const posts=pgTable('posts',{
    id:serial('id').primaryKey().notNull(),
    title:text('title').notNull(),
    content:text('content').notNull(),
    authorId:integer('author_id').notNull().references(()=>users.id)
})