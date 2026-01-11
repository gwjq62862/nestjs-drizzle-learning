import { relations } from "drizzle-orm";
import { jsonb, text } from "drizzle-orm/pg-core";
import { integer } from "drizzle-orm/pg-core";
import { serial } from "drizzle-orm/pg-core";
import { pgTable } from "drizzle-orm/pg-core";
import { users } from "./user.schema";


export const profileInfo = pgTable("profile_info", {
    id: serial("id").primaryKey().notNull(),
    userId: integer("user_id").notNull().references(() => users.id).unique(),
    metadata: jsonb('metadata'),
})

export const profileInfoRelations = relations(profileInfo, ({ one }) => ({
    user: one(users, { fields: [profileInfo.userId], references: [users.id] }),
}));