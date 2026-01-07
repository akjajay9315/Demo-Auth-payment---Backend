// import type { Knex } from "knex";
// import dbConfig from "../config/database.js";

// const config: Knex.Config = {
//   client: "pg",
//   connection: dbConfig.connection,
//   migrations: {
//     directory: "./src/db/migrations",
//   },
// };

// export default config;

import knex from "knex";
import dbConfig from "../config/database.js";

export const db = knex({
  client: "pg",
  connection: dbConfig.connection,
});
