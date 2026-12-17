#!/usr/bin/env -S node
import type { Contract as End } from '../../snapshots/1da37f74148d24d4827289efd761310783565c56d351c086b86935a483d50515/contract';
import endContract from '../../snapshots/1da37f74148d24d4827289efd761310783565c56d351c086b86935a483d50515/contract.json' with { type: 'json' };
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
      this.addRequiredColumnToEmptyTable({
        schema: 'public',
        table: 'User',
        column: 'Email',
        type: 'text',
      }),
      this.addUnique({
        schema: 'public',
        table: 'User',
        constraint: 'User_Email_key',
        columns: ['Email'],
      }),
    ];
  }
}

MigrationCLI.run(import.meta.url, M);
