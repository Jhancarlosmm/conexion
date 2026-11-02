import sqlite3 from 'sqlite3';
import { join } from 'node:path';

type RecordItem = {
  id: number;
  nombre: string;
  descripcion: string;
  activo: boolean;
};

const sqlite = sqlite3.verbose();
const dbPath = join(process.cwd(), 'conexion.db');
const db = new sqlite.Database(dbPath);

const dbReady = new Promise<void>((resolve, reject) => {
  db.serialize(() => {
    db.run(
      `CREATE TABLE IF NOT EXISTS registros (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        nombre TEXT NOT NULL,
        descripcion TEXT NOT NULL,
        activo INTEGER NOT NULL DEFAULT 1
      )`,
      (err) => {
        if (err) {
          reject(err);
          return;
        }

        resolve();
      },
    );
  });
});

function mapRow(row: { id: number; nombre: string; descripcion: string; activo: number }): RecordItem {
  return {
    id: row.id,
    nombre: row.nombre,
    descripcion: row.descripcion,
    activo: Boolean(row.activo),
  };
}

export async function getAllRecords(): Promise<RecordItem[]> {
  await dbReady;

  return new Promise((resolve, reject) => {
    db.all('SELECT * FROM registros ORDER BY id ASC', (err, rows: Array<{ id: number; nombre: string; descripcion: string; activo: number }>) => {
      if (err) {
        reject(err);
        return;
      }

      resolve(rows.map(mapRow));
    });
  });
}

export async function getRecordById(id: number): Promise<RecordItem | undefined> {
  await dbReady;

  return new Promise((resolve, reject) => {
    db.get('SELECT * FROM registros WHERE id = ?', [id], (err, row: { id: number; nombre: string; descripcion: string; activo: number } | undefined) => {
      if (err) {
        reject(err);
        return;
      }

      resolve(row ? mapRow(row) : undefined);
    });
  });
}

export async function createRecord(data: Omit<RecordItem, 'id'>): Promise<RecordItem> {
  await dbReady;

  return new Promise((resolve, reject) => {
    db.run(
      'INSERT INTO registros (nombre, descripcion, activo) VALUES (?, ?, ?)',
      [data.nombre, data.descripcion, data.activo ? 1 : 0],
      function (err) {
        if (err) {
          reject(err);
          return;
        }

        resolve({
          id: this.lastID,
          nombre: data.nombre,
          descripcion: data.descripcion,
          activo: data.activo,
        });
      },
    );
  });
}

export async function updateRecord(id: number, data: Partial<Omit<RecordItem, 'id'>>): Promise<RecordItem | undefined> {
  await dbReady;

  const current = await getRecordById(id);

  if (!current) {
    return undefined;
  }

  const updatedRecord = {
    nombre: data.nombre ?? current.nombre,
    descripcion: data.descripcion ?? current.descripcion,
    activo: data.activo ?? current.activo,
  };

  return new Promise((resolve, reject) => {
    db.run(
      'UPDATE registros SET nombre = ?, descripcion = ?, activo = ? WHERE id = ?',
      [updatedRecord.nombre, updatedRecord.descripcion, updatedRecord.activo ? 1 : 0, id],
      function (err) {
        if (err) {
          reject(err);
          return;
        }

        resolve({ id, ...updatedRecord });
      },
    );
  });
}

export async function deleteRecord(id: number): Promise<boolean> {
  await dbReady;

  return new Promise((resolve, reject) => {
    db.run('DELETE FROM registros WHERE id = ?', [id], function (err) {
      if (err) {
        reject(err);
        return;
      }

      resolve(this.changes > 0);
    });
  });
}
