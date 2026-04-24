import { useSQLiteContext } from "expo-sqlite";
import { useCallback, useEffect, useState } from "react";
import { Note } from "../db/database";

export function useNotesData() {
  const db = useSQLiteContext();
  const [notes, setNotes] = useState<Note[]>([]);
  const [isShowingArchived, setIsShowingArchived] = useState(false);

  const fetchNotes = useCallback(
    async (showArchived = isShowingArchived) => {
      setIsShowingArchived(showArchived);
      const query = showArchived
        ? "SELECT * FROM notes WHERE is_archived = 1 AND is_deleted = 0 ORDER BY updated_at DESC"
        : "SELECT * FROM notes WHERE is_archived = 0 AND is_deleted = 0 ORDER BY is_pinned DESC, updated_at DESC";

      const result = await db.getAllAsync<Note>(query);
      setNotes(result);
    },
    [db, isShowingArchived],
  );

  useEffect(() => {
    fetchNotes(false);
  }, [fetchNotes]);

  return {
    notes,
    fetchNotes,
    isShowingArchived,
  };
}
