import type { Knex } from "knex";
import dotenv from "dotenv";

dotenv.config(); 

// Validate required environment variables
const requiredEnvVars = {
  DB_HOST: process.env.DB_HOST,
  DB_USER: process.env.DB_USER,
  DB_PASSWORD: process.env.DB_PASSWORD,
  DB_NAME: process.env.DB_NAME,
};

const missing = Object.entries(requiredEnvVars)
  .filter(([_, value]) => !value)
  .map(([key]) => key);

if (missing.length > 0) {
  throw new Error(
    `Missing required environment variables: ${missing.join(", ")}\n` +
    `Please add them to your .env file in the backend directory.`
  );
}

export const dbConfig: Knex.StaticConnectionConfig = {
  host: requiredEnvVars.DB_HOST!,
  user: requiredEnvVars.DB_USER!,
  password: requiredEnvVars.DB_PASSWORD!,
  database: requiredEnvVars.DB_NAME!,
};

export default {
  client: "pg",
  connection: dbConfig,
};
