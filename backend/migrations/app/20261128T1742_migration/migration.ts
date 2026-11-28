#!/usr/bin/env -S node
import type { Contract as Start } from '../../snapshots/7132601b4aee064d939f06f5f9c26bdac512488321f98bd7e0d95b2ff94c8725/contract';
import startContract from '../../snapshots/7132601b4aee064d939f06f5f9c26bdac512488321f98bd7e0d95b2ff94c8725/contract.json' with { type: 'json' };
import type { Contract as End } from '../../snapshots/dd16c4d129fa444888763215ee97a0a35a27f391d8fe2319d3e2eb86da468eb2/contract';
import endContract from '../../snapshots/dd16c4d129fa444888763215ee97a0a35a27f391d8fe2319d3e2eb86da468eb2/contract.json' with { type: 'json' };
import { Migration, MigrationCLI, col, fn, primaryKey, sql } from '@prisma/orm-postgres/migration';

export default class M extends Migration<Start, End> {
  override readonly startContractJson = startContract;
  override readonly endContractJson = endContract;

  override get operations() {
    return [
      ...this.renameColumn({
        schema: 'public',
        table: 'User',
        column: 'updatedAt',
        to: 'UpdatedAt',
      }),
      this.createTable({
        schema: 'public',
        table: 'RefreshToken',
        columns: [
          col('CreatedAt', 'timestamptz(3)', {
            notNull: true,
            default: fn(sql`now()`),
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('ExpiresAt', 'timestamptz(3)', {
            notNull: true,
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('ID', 'SERIAL', { notNull: true, codecRef: { codecId: 'pg/int4@1' } }),
          col('RevokedAt', 'timestamptz(3)', {
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('TokenHash', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('UserID', 'int4', { notNull: true, codecRef: { codecId: 'pg/int4@1' } }),
        ],
        constraints: [primaryKey(['ID'])],
      }),
      this.addUnique({
        schema: 'public',
        table: 'RefreshToken',
        constraint: 'RefreshToken_TokenHash_key',
        columns: ['TokenHash'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'RefreshToken',
        index: 'RefreshToken_UserID_idx_3a5c21da',
        columns: ['UserID'],
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'RefreshToken',
        foreignKey: {
          name: 'RefreshToken_UserID_fkey',
          columns: ['UserID'],
          references: { schema: 'public', table: 'User', columns: ['ID'] },
          onDelete: 'cascade',
        },
      }),
    ];
  }
}

MigrationCLI.run(import.meta.url, M);
