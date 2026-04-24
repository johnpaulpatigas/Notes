import React, { useEffect, useState } from "react";
import { StyleSheet } from "react-native";
import { ActionMenuModal } from "../components/ActionMenuModal";
import { ConfirmationModal } from "../components/ConfirmationModal";
import { ModalScreenLayout } from "../components/ModalScreenLayout";
import { NoteList } from "../components/NoteList";
import { Note } from "../db/database";
import { useNoteActions } from "../hooks/useNoteActions";
import { useNoteMenu } from "../hooks/useNoteMenu";
import { useNotesData } from "../hooks/useNotesData";

interface ArchiveScreenProps {
  visible: boolean;
  onClose: () => void;
}

export function ArchiveScreen({ visible, onClose }: ArchiveScreenProps) {
  const { notes, fetchNotes } = useNotesData();
  const { toggleArchive, deleteNote } = useNoteActions({
    onSuccess: () => fetchNotes(true),
  });
  const [selectedNote, setSelectedNote] = useState<Note | null>(null);
  const [menuVisible, setMenuVisible] = useState(false);
  const [deleteConfirmVisible, setDeleteConfirmVisible] = useState(false);

  useEffect(() => {
    if (visible) {
      fetchNotes(true);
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

  const menuItems = useNoteMenu({
    note: selectedNote,
    context: "archive",
    onToggleArchive: handleUnarchive,
    onDeleteRequest: () => setDeleteConfirmVisible(true),
  });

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

      <ConfirmationModal
        visible={deleteConfirmVisible}
        onClose={() => setDeleteConfirmVisible(false)}
        onConfirm={confirmDelete}
        title="Are you sure you want to delete this note from the archive?"
        confirmText="Delete Note"
      />
    </ModalScreenLayout>
  );
}

const styles = StyleSheet.create({
  listContent: {
    padding: 10,
  },
});
