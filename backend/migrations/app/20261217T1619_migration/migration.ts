#!/usr/bin/env -S node
import type { Contract as End } from '../../snapshots/5cfefb701e3904466430392bee0aca1dd31a99c77fd1dc2131401f0a0e539d7f/contract';
import endContract from '../../snapshots/5cfefb701e3904466430392bee0aca1dd31a99c77fd1dc2131401f0a0e539d7f/contract.json' with { type: 'json' };
import type { Contract as Start } from '../../snapshots/d937a19e9d249c57626ce68d23e0158d4457d5d74599f9b7710d7eff136f57a7/contract';
import startContract from '../../snapshots/d937a19e9d249c57626ce68d23e0158d4457d5d74599f9b7710d7eff136f57a7/contract.json' with { type: 'json' };
import { Migration, MigrationCLI, col } from '@prisma/orm-postgres/migration';

export default class M extends Migration<Start, End> {
  override readonly startContractJson = startContract;
  override readonly endContractJson = endContract;

  override get operations() {
    return [
      ...this.renameColumn({
        schema: 'public',
        table: 'activities',
        column: 'calories',
        to: 'Calories',
      }),
      ...this.renameColumn({
        schema: 'public',
        table: 'activities',
        column: 'distance',
        to: 'Distance',
      }),
      ...this.renameColumn({
        schema: 'public',
        table: 'activities',
        column: 'duration',
        to: 'Duration',
      }),
      ...this.renameColumn({ schema: 'public', table: 'activities', column: 'id', to: 'Id' }),
      ...this.renameColumn({ schema: 'public', table: 'activities', column: 'type', to: 'Type' }),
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
