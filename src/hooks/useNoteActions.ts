import { useSQLiteContext } from "expo-sqlite";

interface NoteActionsOptions {
  onSuccess?: () => void;
}

export function useNoteActions(options?: NoteActionsOptions) {
  const db = useSQLiteContext();

  const addNote = async (title: string, content: string, tags: string = "") => {
    await db.runAsync(
      "INSERT INTO notes (title, content, tags) VALUES (?, ?, ?)",
      [title, content, tags],
    );
    options?.onSuccess?.();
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
    options?.onSuccess?.();
  };

  const togglePin = async (id: number, currentPinned: boolean) => {
    await db.runAsync("UPDATE notes SET is_pinned = ? WHERE id = ?", [
      currentPinned ? 0 : 1,
      id,
    ]);
    options?.onSuccess?.();
  };

  const toggleArchive = async (id: number, currentArchived: boolean) => {
    await db.runAsync(
      "UPDATE notes SET is_archived = ?, is_pinned = 0 WHERE id = ?",
      [currentArchived ? 0 : 1, id],
    );
    options?.onSuccess?.();
  };

  const deleteNote = async (id: number) => {
    await db.runAsync(
      "UPDATE notes SET is_deleted = 1, deleted_at = CURRENT_TIMESTAMP WHERE id = ?",
      [id],
    );
    options?.onSuccess?.();
  };

  const restoreNote = async (id: number) => {
    await db.runAsync(
      "UPDATE notes SET is_deleted = 0, deleted_at = NULL WHERE id = ?",
      [id],
    );
    options?.onSuccess?.();
  };

  const permanentlyDeleteNote = async (id: number) => {
    await db.runAsync("DELETE FROM notes WHERE id = ?", [id]);
    options?.onSuccess?.();
  };

  const emptyTrash = async () => {
    await db.runAsync("DELETE FROM notes WHERE is_deleted = 1");
    options?.onSuccess?.();
  };

  return {
    addNote,
    updateNote,
    togglePin,
    toggleArchive,
    deleteNote,
    restoreNote,
    permanentlyDeleteNote,
    emptyTrash,
  };
}
