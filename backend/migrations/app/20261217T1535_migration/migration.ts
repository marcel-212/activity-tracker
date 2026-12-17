#!/usr/bin/env -S node
import type { Contract as Start } from '../../snapshots/d937a19e9d249c57626ce68d23e0158d4457d5d74599f9b7710d7eff136f57a7/contract';
import startContract from '../../snapshots/d937a19e9d249c57626ce68d23e0158d4457d5d74599f9b7710d7eff136f57a7/contract.json' with { type: 'json' };
import type { Contract as End } from '../../snapshots/ec0cec03e593b21291d20880813ecc09252c886e95b2245c8ed9cb79957ef08d/contract';
import endContract from '../../snapshots/ec0cec03e593b21291d20880813ecc09252c886e95b2245c8ed9cb79957ef08d/contract.json' with { type: 'json' };
import { Migration, MigrationCLI, col } from '@prisma/orm-postgres/migration';

export default class M extends Migration<Start, End> {
  override readonly startContractJson = startContract;
  override readonly endContractJson = endContract;

  override get operations() {
    return [
      this.dropColumn({ schema: 'public', table: 'User', column: 'FirstName' }),
      this.dropColumn({ schema: 'public', table: 'User', column: 'LastName' }),
      this.addColumn({
        schema: 'public',
        table: 'User',
        column: col('Age', 'int4', { codecRef: { codecId: 'pg/int4@1' } }),
      }),
      this.addColumn({
        schema: 'public',
        table: 'User',
        column: col('Gender', 'text', { codecRef: { codecId: 'pg/text@1' } }),
      }),
      this.addColumn({
        schema: 'public',
        table: 'User',
        column: col('Height', 'int4', { codecRef: { codecId: 'pg/int4@1' } }),
      }),
      this.addColumn({
        schema: 'public',
        table: 'User',
        column: col('Weight', 'float8', { codecRef: { codecId: 'pg/float8@1' } }),
      }),
    ];
  }
}

MigrationCLI.run(import.meta.url, M);
