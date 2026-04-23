import { useSQLiteContext } from "expo-sqlite";
import { useEffect, useState } from "react";
import { Note } from "../db/database";

export function useNotes() {
  const db = useSQLiteContext();
  const [notes, setNotes] = useState<Note[]>([]);

  const fetchNotes = async () => {
    const result = await db.getAllAsync<Note>(
      "SELECT * FROM notes ORDER BY is_pinned DESC, updated_at DESC",
    );
    setNotes(result);
  };

  const addNote = async (title: string, content: string) => {
    await db.runAsync("INSERT INTO notes (title, content) VALUES (?, ?)", [
      title,
      content,
    ]);
    await fetchNotes();
  };

  const togglePin = async (id: number, currentPinned: boolean) => {
    await db.runAsync("UPDATE notes SET is_pinned = ? WHERE id = ?", [
      currentPinned ? 0 : 1,
      id,
    ]);
    await fetchNotes();
  };

  const updateNote = async (id: number, title: string, content: string) => {
    await db.runAsync(
      "UPDATE notes SET title = ?, content = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?",
      [title, content, id],
    );
    await fetchNotes();
  };

  const deleteNote = async (id: number) => {
    await db.runAsync("DELETE FROM notes WHERE id = ?", [id]);
    await fetchNotes();
  };

  useEffect(() => {
    fetchNotes();
  }, []);

  return { notes, addNote, updateNote, deleteNote, togglePin, fetchNotes };
}
