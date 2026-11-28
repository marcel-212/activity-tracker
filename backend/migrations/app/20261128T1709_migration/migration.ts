#!/usr/bin/env -S node
import type { Contract as End } from '../../snapshots/7132601b4aee064d939f06f5f9c26bdac512488321f98bd7e0d95b2ff94c8725/contract';
import endContract from '../../snapshots/7132601b4aee064d939f06f5f9c26bdac512488321f98bd7e0d95b2ff94c8725/contract.json' with { type: 'json' };
import { Migration, MigrationCLI, col, fn, primaryKey, sql } from '@prisma/orm-postgres/migration';

export default class M extends Migration<never, End> {
  override readonly endContractJson = endContract;

  override get operations() {
    return [
      this.createSchema({ schema: 'public' }),
      this.createTable({
        schema: 'public',
        table: 'User',
        columns: [
          col('CreatedAt', 'timestamptz(3)', {
            notNull: true,
            default: fn(sql`now()`),
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('FirstName', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('ID', 'SERIAL', { notNull: true, codecRef: { codecId: 'pg/int4@1' } }),
          col('LastName', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('Login', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('Password', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('updatedAt', 'timestamptz(3)', {
            notNull: true,
            default: fn(sql`now()`),
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
        ],
        constraints: [primaryKey(['ID'])],
      }),
      this.addUnique({
        schema: 'public',
        table: 'User',
        constraint: 'User_Login_key',
        columns: ['Login'],
      }),
    ];
  }
}

MigrationCLI.run(import.meta.url, M);
