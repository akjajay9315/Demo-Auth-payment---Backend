import dotenv from "dotenv";
dotenv.config();

import type { Knex } from "knex";
import dbConfig from "./src/config/database.js";

const config: Knex.Config = {
  client: "pg",
  connection: dbConfig.connection,
  migrations: {
    directory: "./src/db/migrations",
  },
};

export default config;
