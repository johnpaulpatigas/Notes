import { Trash2, Undo } from "lucide-react-native";
import React, { useEffect, useState } from "react";
import { StyleSheet } from "react-native";
import { ActionMenuModal, MenuItem } from "../components/ActionMenuModal";
import { ConfirmDeleteModal } from "../components/ConfirmDeleteModal";
import { ModalScreenLayout } from "../components/ModalScreenLayout";
import { NoteList } from "../components/NoteList";
import { Note } from "../db/database";
import { useNotes } from "../hooks/useNotes";

interface ArchivedNotesScreenProps {
  visible: boolean;
  onClose: () => void;
}

export function ArchivedNotesScreen({
  visible,
  onClose,
}: ArchivedNotesScreenProps) {
  const { notes, toggleArchive, deleteNote, fetchNotes } = useNotes();
  const [selectedNote, setSelectedNote] = useState<Note | null>(null);
  const [menuVisible, setMenuVisible] = useState(false);
  const [deleteConfirmVisible, setDeleteConfirmVisible] = useState(false);

  useEffect(() => {
    if (visible) {
      fetchNotes(true);
    } else {
      fetchNotes(false);
    }
  }, [visible, fetchNotes]);

  const handleAction = (note: Note) => {
    setSelectedNote(note);
    setMenuVisible(true);
  };

  const handleUnarchive = () => {
    if (selectedNote) {
      toggleArchive(selectedNote.id, true);
      setMenuVisible(false);
      setSelectedNote(null);
    }
  };

  const confirmDelete = () => {
    if (selectedNote) {
      deleteNote(selectedNote.id);
      setDeleteConfirmVisible(false);
      setSelectedNote(null);
    }
  };

  const menuItems: MenuItem[] = [
    {
      label: "Unarchive Note",
      icon: Undo,
      onPress: handleUnarchive,
    },
    {
      label: "Delete Note",
      icon: Trash2,
      onPress: () => setDeleteConfirmVisible(true),
      isDanger: true,
    },
  ];

  return (
    <ModalScreenLayout visible={visible} onClose={onClose} title="Archive">
      <NoteList
        data={notes}
        onNotePress={handleAction}
        onNoteActionPress={handleAction}
        isArchived
        contentContainerStyle={styles.listContent}
      />

      <ActionMenuModal
        visible={menuVisible}
        onClose={() => setMenuVisible(false)}
        menuItems={menuItems}
      />

      <ConfirmDeleteModal
        visible={deleteConfirmVisible}
        onClose={() => setDeleteConfirmVisible(false)}
        onConfirm={confirmDelete}
        title="Are you sure you want to delete this archived note?"
      />
    </ModalScreenLayout>
  );
}

const styles = StyleSheet.create({
  listContent: {
    padding: 10,
  },
});
