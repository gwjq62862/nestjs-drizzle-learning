import { integer } from "drizzle-orm/pg-core";
import { pgTable } from "drizzle-orm/pg-core";
import { groups } from "./group.schema";
import { primaryKey } from "drizzle-orm/pg-core";
import { index } from "drizzle-orm/pg-core";
import { users } from "./user.schema";
import { relations } from "drizzle-orm";


export const gropuToUser=pgTable('group_to_user',{
    groupId:integer('group_id').notNull().references(()=>groups.id),
    userId:integer('user_id').notNull().references(()=>users.id)
},(t)=>[
    primaryKey({columns:[t.groupId,t.userId]}),
    index('idx_group_to_user').on(t.groupId,t.userId)
])

export const gropuToUserRelations = relations(gropuToUser, ({ one }) => ({
    group: one(groups, { fields: [gropuToUser.groupId], references: [groups.id] }),
    user: one(users, { fields: [gropuToUser.userId], references: [users.id] }),
}));