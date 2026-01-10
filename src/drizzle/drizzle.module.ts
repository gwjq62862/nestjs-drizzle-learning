import { Module } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { NodePgDatabase } from 'drizzle-orm/node-postgres';
import { Pool } from 'pg';
import * as schema from './schema/schema';
import { drizzle } from 'drizzle-orm/node-postgres';

export const DRIZZLE=Symbol( 'Drizzle')
@Module({
    providers:[{
        provide:DRIZZLE,
        inject:[ConfigService],
        useFactory:(configService:ConfigService)=>{
            const connectionString=configService.get<string>("DATABASE_URL")
            const pool=new Pool({
                connectionString,
                ssl:true,
            })
             return drizzle(pool, { schema }) as NodePgDatabase<typeof schema>;
        }
    }],


})
export class DrizzleModule {}
