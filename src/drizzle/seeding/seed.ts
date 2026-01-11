
import { Pool } from 'pg'
import * as schema from '../schema/schema'
import { drizzle } from 'drizzle-orm/node-postgres';
import { NodePgDatabase } from 'drizzle-orm/node-postgres/driver'

import "dotenv/config" // don't foget to import this otherwise your db url will be undefined
import { seed } from 'drizzle-seed';

const pool = new Pool({
    connectionString: process.env.DATABASE_URL,
    ssl: true,
})

const db = drizzle(pool, { schema }) as NodePgDatabase<typeof schema>
async function main() {

    await seed(db, schema).refine((f) => ({
        users: {
            columns: {
                name: f.fullName(),
                email: f.email(),
                password: f.string({ arraySize: 10 })
            },
            count: 50,
            with: {
                profileInfo: 1,
                posts: 5,

            }
        },
        posts: {
            columns: {
                content: f.loremIpsum({ sentencesCount: 2 }),
                with: {
                    comments: 3,
                }
            }
        }
    }));

    console.log('Seeding finished!');
    await pool.end();

}


main().catch((err) => {
    console.error('Seed failed:', err);
    process.exit(1);
});