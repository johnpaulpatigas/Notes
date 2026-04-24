import { useSQLiteContext } from "expo-sqlite";
import { useCallback, useState } from "react";
import { Note } from "../db/database";

export function useTrashData() {
  const db = useSQLiteContext();
  const [deletedNotes, setDeletedNotes] = useState<Note[]>([]);

  const fetchDeletedNotes = useCallback(async () => {
    await db.runAsync(
      "DELETE FROM notes WHERE is_deleted = 1 AND deleted_at <= date('now', '-30 days')",
    );

    const result = await db.getAllAsync<Note>(
      "SELECT * FROM notes WHERE is_deleted = 1 ORDER BY deleted_at DESC",
    );
    setDeletedNotes(result);
  }, [db]);

  return {
    deletedNotes,
    fetchDeletedNotes,
  };
}
