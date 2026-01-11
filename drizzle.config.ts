import { defineConfig } from 'drizzle-kit';
import "dotenv/config"
export default defineConfig({
dialect:"postgresql",
schema:"./src/drizzle/schema/**.schema.ts",
dbCredentials:{
    url:process.env.DATABASE_URL!, // make sure to set DATABASE_URL in your .env file
}
});