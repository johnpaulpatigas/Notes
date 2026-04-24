import * as SQLite from "expo-sqlite";

export const dbName = "notes.db";

export interface Note {
  id: number;
  title: string;
  content: string;
  is_pinned: number;
  is_archived: number;
  is_deleted: number;
  tags?: string;
  updated_at: string;
  deleted_at?: string | null;
}

export async function migrateDbIfNeeded(db: SQLite.SQLiteDatabase) {
  await db.execAsync(`
    PRAGMA journal_mode = WAL;
    CREATE TABLE IF NOT EXISTS notes (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      content TEXT NOT NULL,
      is_pinned INTEGER DEFAULT 0,
      is_archived INTEGER DEFAULT 0,
      is_deleted INTEGER DEFAULT 0,
      tags TEXT DEFAULT '',
      updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      deleted_at DATETIME
    );
  `);

  const tableInfo = (await db.getAllAsync("PRAGMA table_info(notes)")) as any[];
  const hasIsPinned = tableInfo.some((column) => column.name === "is_pinned");

  if (!hasIsPinned) {
    await db.execAsync(
      "ALTER TABLE notes ADD COLUMN is_pinned INTEGER DEFAULT 0;",
    );
  }

  const hasIsArchived = tableInfo.some(
    (column) => column.name === "is_archived",
  );
  if (!hasIsArchived) {
    await db.execAsync(
      "ALTER TABLE notes ADD COLUMN is_archived INTEGER DEFAULT 0;",
    );
  }

  const hasTags = tableInfo.some((column) => column.name === "tags");
  if (!hasTags) {
    await db.execAsync("ALTER TABLE notes ADD COLUMN tags TEXT DEFAULT '';");
  }

  const hasIsDeleted = tableInfo.some((column) => column.name === "is_deleted");
  if (!hasIsDeleted) {
    await db.execAsync(
      "ALTER TABLE notes ADD COLUMN is_deleted INTEGER DEFAULT 0;",
    );
  }

  const hasDeletedAt = tableInfo.some((column) => column.name === "deleted_at");
  if (!hasDeletedAt) {
    await db.execAsync("ALTER TABLE notes ADD COLUMN deleted_at DATETIME;");
  }
}
