import type { Knex } from "knex";

export async function up(knex: Knex): Promise<void> {
    await knex.schema.createTable("payments", (table) => {
        table.increments("id").primary();

        table
            .integer("user_id")
            .unsigned()
            .references("id")
            .inTable("users")
            .onDelete("CASCADE");

        table.string("stripe_payment_intent_id").notNullable().unique();
        table.integer("amount").notNullable();
        table.string("currency").notNullable();
        table.string("status").notNullable();

        table.timestamps(true, true);
    });
}

export async function down(knex: Knex): Promise<void> {
    await knex.schema.dropTableIfExists("payments");
}
