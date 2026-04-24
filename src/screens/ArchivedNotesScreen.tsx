import { ArrowLeft, Trash2, Undo } from "lucide-react-native";
import React, { useEffect, useState } from "react";
import {
  FlatList,
  Modal,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { ActionMenuModal, MenuItem } from "../components/ActionMenuModal";
import { ConfirmDeleteModal } from "../components/ConfirmDeleteModal";
import { EmptyState } from "../components/EmptyState";
import { NoteCard } from "../components/NoteCard";
import { useTheme } from "../context/ThemeContext";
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
  const { isDark } = useTheme();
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
  }, [visible]);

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
    <Modal
      visible={visible}
      animationType="slide"
      presentationStyle="fullScreen"
    >
      <SafeAreaView
        style={[styles.container, isDark && { backgroundColor: "#000000" }]}
      >
        <View style={styles.header}>
          <TouchableOpacity onPress={onClose} style={styles.backBtn}>
            <ArrowLeft size={24} color={isDark ? "#FFFFFF" : "#1A1A1A"} />
          </TouchableOpacity>
          <Text style={[styles.headerTitle, isDark && { color: "#FFFFFF" }]}>
            Archived Notes
          </Text>
          <View style={{ width: 40 }} />
        </View>

        <FlatList
          data={notes}
          keyExtractor={(item) => item.id.toString()}
          renderItem={({ item }) => (
            <NoteCard
              item={item}
              onPress={handleAction}
              onActionPress={handleAction}
              isArchived
            />
          )}
          contentContainerStyle={styles.listContent}
          ListEmptyComponent={<EmptyState isArchived />}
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
      </SafeAreaView>
    </Modal>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F8F9FA",
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    paddingVertical: 15,
  },
  backBtn: {
    padding: 4,
  },
  headerTitle: {
    fontSize: 20,
    fontFamily: "Inter-Bold",
    color: "#1A1A1A",
  },
  listContent: {
    padding: 20,
  },
});
