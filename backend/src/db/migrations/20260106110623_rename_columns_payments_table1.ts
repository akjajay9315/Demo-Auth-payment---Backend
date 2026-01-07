import type { Knex } from "knex";

export async function up(knex: Knex): Promise<void> {
    const hasStatus = await knex.schema.hasColumn("payments", "status");
    const hasSession = await knex.schema.hasColumn("payments", "stripe_session_id");
    const hasIntent = await knex.schema.hasColumn("payments", "stripe_payment_intent_id");

    await knex.schema.alterTable("payments", (table) => {
        if (hasIntent) {
            table.dropColumn("stripe_payment_intent_id");
        }

        if (!hasSession) {
            table.string("stripe_session_id").unique();
        }

        if (!hasStatus) {
            table
                .enum("status", ["PENDING", "COMPLETED"])
                .notNullable()
                .defaultTo("PENDING");
        }
    });
}

export async function down(knex: Knex): Promise<void> {
    const hasStatus = await knex.schema.hasColumn("payments", "status");
    const hasSession = await knex.schema.hasColumn("payments", "stripe_session_id");

    await knex.schema.alterTable("payments", (table) => {
        if (hasStatus) table.dropColumn("status");
        if (hasSession) table.dropColumn("stripe_session_id");
    });
}