import { useSQLiteContext } from "expo-sqlite";
import { useCallback, useEffect, useState } from "react";
import { Note } from "../db/database";

export function useNotes() {
  const db = useSQLiteContext();
  const [notes, setNotes] = useState<Note[]>([]);
  const [deletedNotes, setDeletedNotes] = useState<Note[]>([]);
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

  const fetchDeletedNotes = useCallback(async () => {
    // Auto-cleanup: Delete notes older than 30 days
    await db.runAsync(
      "DELETE FROM notes WHERE is_deleted = 1 AND deleted_at <= date('now', '-30 days')",
    );

    const result = await db.getAllAsync<Note>(
      "SELECT * FROM notes WHERE is_deleted = 1 ORDER BY deleted_at DESC",
    );
    setDeletedNotes(result);
  }, [db]);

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
    await db.runAsync(
      "UPDATE notes SET is_deleted = 1, deleted_at = CURRENT_TIMESTAMP WHERE id = ?",
      [id],
    );
    await fetchNotes();
  };

  const restoreNote = async (id: number) => {
    await db.runAsync(
      "UPDATE notes SET is_deleted = 0, deleted_at = NULL WHERE id = ?",
      [id],
    );
    await fetchDeletedNotes();
    await fetchNotes();
  };

  const permanentlyDeleteNote = async (id: number) => {
    await db.runAsync("DELETE FROM notes WHERE id = ?", [id]);
    await fetchDeletedNotes();
  };

  const emptyTrash = async () => {
    await db.runAsync("DELETE FROM notes WHERE is_deleted = 1");
    await fetchDeletedNotes();
  };

  useEffect(() => {
    fetchNotes(false);
  }, []);

  return {
    notes,
    deletedNotes,
    addNote,
    updateNote,
    deleteNote,
    restoreNote,
    permanentlyDeleteNote,
    emptyTrash,
    togglePin,
    toggleArchive,
    fetchNotes,
    fetchDeletedNotes,
  };
}
