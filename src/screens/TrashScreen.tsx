import React, { useEffect, useState } from "react";
import { StyleSheet, Text, TouchableOpacity } from "react-native";
import { ActionMenuModal } from "../components/ActionMenuModal";
import { ConfirmationModal } from "../components/ConfirmationModal";
import { ModalScreenLayout } from "../components/ModalScreenLayout";
import { NoteList } from "../components/NoteList";
import { useTheme } from "../context/ThemeContext";
import { Note } from "../db/database";
import { useNoteActions } from "../hooks/useNoteActions";
import { useNoteMenu } from "../hooks/useNoteMenu";
import { useTrashData } from "../hooks/useTrashData";

interface TrashScreenProps {
  visible: boolean;
  onClose: () => void;
}

export function TrashScreen({ visible, onClose }: TrashScreenProps) {
  const { isDark } = useTheme();
  const { deletedNotes, fetchDeletedNotes } = useTrashData();
  const { restoreNote, permanentlyDeleteNote, emptyTrash } = useNoteActions({
    onSuccess: fetchDeletedNotes,
  });
  const [selectedNote, setSelectedNote] = useState<Note | null>(null);
  const [menuVisible, setMenuVisible] = useState(false);
  const [deleteConfirmVisible, setDeleteConfirmVisible] = useState(false);
  const [emptyTrashConfirmVisible, setEmptyTrashConfirmVisible] =
    useState(false);

  useEffect(() => {
    if (visible) {
      fetchDeletedNotes();
    }
  }, [visible, fetchDeletedNotes]);

  const handleAction = (note: Note) => {
    setSelectedNote(note);
    setMenuVisible(true);
  };

  const handleRestore = () => {
    if (selectedNote) {
      restoreNote(selectedNote.id);
      setSelectedNote(null);
    }
  };

  const handleDeletePermanently = () => {
    if (selectedNote) {
      setDeleteConfirmVisible(true);
    }
  };

  const confirmDeletePermanently = () => {
    if (selectedNote) {
      permanentlyDeleteNote(selectedNote.id);
      setSelectedNote(null);
    }
  };

  const handleEmptyTrash = () => {
    if (deletedNotes.length === 0) return;
    setEmptyTrashConfirmVisible(true);
  };

  const menuItems = useNoteMenu({
    note: selectedNote,
    context: "trash",
    onRestore: handleRestore,
    onDeleteRequest: handleDeletePermanently,
  });

  return (
    <ModalScreenLayout
      visible={visible}
      onClose={onClose}
      title="Trash"
      rightHeaderAction={
        <TouchableOpacity
          onPress={handleEmptyTrash}
          disabled={deletedNotes.length === 0}
        >
          <Text
            style={[
              styles.emptyTrashBtn,
              deletedNotes.length === 0 && { opacity: 0.5 },
            ]}
          >
            Empty
          </Text>
        </TouchableOpacity>
      }
    >
      <NoteList
        data={deletedNotes}
        onNotePress={handleAction}
        onNoteActionPress={handleAction}
        isTrash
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
        onConfirm={confirmDeletePermanently}
        title="This note will be gone forever. This action cannot be undone."
        confirmText="Delete Permanently"
      />

      <ConfirmationModal
        visible={emptyTrashConfirmVisible}
        onClose={() => setEmptyTrashConfirmVisible(false)}
        onConfirm={emptyTrash}
        title="All notes in the trash will be permanently deleted. This action cannot be undone."
        confirmText="Empty Trash"
      />
    </ModalScreenLayout>
  );
}

const styles = StyleSheet.create({
  emptyTrashBtn: {
    fontSize: 16,
    fontFamily: "Inter-SemiBold",
    color: "#FF3B30",
  },
  listContent: {
    padding: 10,
  },
});
