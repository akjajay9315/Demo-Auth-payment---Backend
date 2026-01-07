import type { Knex } from "knex";

export async function up(knex: Knex): Promise<void> {
  await knex.schema.alterTable("otp_auth", (table) => {
    table.unique(["user_id"]);
  });
}

export async function down(knex: Knex): Promise<void> {
  await knex.schema.alterTable("otp_auth", (table) => {
    table.dropUnique(["user_id"]);
  });
}
