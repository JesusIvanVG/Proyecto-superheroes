import { Knex } from "knex";

export async function up(knex: Knex): Promise<void> {
  return knex.schema.alterTable('catsuperheroe', (table) => {
    table.decimal('precio', 10, 2).defaultTo(99.99); // default price in USD
  });
}

export async function down(knex: Knex): Promise<void> {
  return knex.schema.alterTable('catsuperheroe', (table) => {
    table.dropColumn('precio');
  });
}
