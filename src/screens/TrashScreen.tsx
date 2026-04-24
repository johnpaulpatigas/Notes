import { Trash2, Undo } from "lucide-react-native";
import React, { useEffect, useState } from "react";
import { Alert, StyleSheet, Text, TouchableOpacity } from "react-native";
import { ActionMenuModal, MenuItem } from "../components/ActionMenuModal";
import { ModalScreenLayout } from "../components/ModalScreenLayout";
import { NoteList } from "../components/NoteList";
import { useTheme } from "../context/ThemeContext";
import { Note } from "../db/database";
import { useNoteActions } from "../hooks/useNoteActions";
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
      Alert.alert(
        "Delete Permanently",
        "This note will be gone forever. This action cannot be undone.",
        [
          { text: "Cancel", style: "cancel" },
          {
            text: "Delete",
            style: "destructive",
            onPress: () => {
              permanentlyDeleteNote(selectedNote.id);
              setSelectedNote(null);
            },
          },
        ],
      );
    }
  };

  const handleEmptyTrash = () => {
    if (deletedNotes.length === 0) return;
    Alert.alert(
      "Empty Trash",
      "All notes in the trash will be permanently deleted. This action cannot be undone.",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Empty Trash",
          style: "destructive",
          onPress: () => emptyTrash(),
        },
      ],
    );
  };

  const menuItems: MenuItem[] = [
    {
      label: "Restore Note",
      icon: Undo,
      onPress: handleRestore,
    },
    {
      label: "Delete Permanently",
      icon: Trash2,
      onPress: handleDeletePermanently,
      isDanger: true,
    },
  ];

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
