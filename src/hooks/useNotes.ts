import { useSQLiteContext } from "expo-sqlite";
import { useCallback, useEffect, useState } from "react";
import { Note } from "../db/database";

export function useNotes() {
  const db = useSQLiteContext();
  const [notes, setNotes] = useState<Note[]>([]);
  const [isShowingArchived, setIsShowingArchived] = useState(false);

  const fetchNotes = useCallback(
    async (showArchived = isShowingArchived) => {
      setIsShowingArchived(showArchived);
      const query = showArchived
        ? "SELECT * FROM notes WHERE is_archived = 1 ORDER BY updated_at DESC"
        : "SELECT * FROM notes WHERE is_archived = 0 ORDER BY is_pinned DESC, updated_at DESC";

      const result = await db.getAllAsync<Note>(query);
      setNotes(result);
    },
    [db, isShowingArchived],
  );

  const addNote = async (title: string, content: string, tags: string = "") => {
    await db.runAsync(
      "INSERT INTO notes (title, content, tags) VALUES (?, ?, ?)",
      [title, content, tags],
    );
    await fetchNotes(false);
  };

  const togglePin = async (id: number, currentPinned: boolean) => {
    await db.runAsync("UPDATE notes SET is_pinned = ? WHERE id = ?", [
      currentPinned ? 0 : 1,
      id,
    ]);
    await fetchNotes();
  };

  const toggleArchive = async (id: number, currentArchived: boolean) => {
    await db.runAsync(
      "UPDATE notes SET is_archived = ?, is_pinned = 0 WHERE id = ?",
      [currentArchived ? 0 : 1, id],
    );
    await fetchNotes();
  };

  const updateNote = async (
    id: number,
    title: string,
    content: string,
    tags: string = "",
  ) => {
    await db.runAsync(
      "UPDATE notes SET title = ?, content = ?, tags = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?",
      [title, content, tags, id],
    );
    await fetchNotes();
  };

  const deleteNote = async (id: number) => {
    await db.runAsync("DELETE FROM notes WHERE id = ?", [id]);
    await fetchNotes();
  };

  useEffect(() => {
    fetchNotes(false);
  }, []);

  return {
    notes,
    addNote,
    updateNote,
    deleteNote,
    togglePin,
    toggleArchive,
    fetchNotes,
  };
}
