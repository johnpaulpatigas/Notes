import { ArrowLeft, Trash2, Undo } from "lucide-react-native";
import React, { useEffect, useState } from "react";
import {
  Alert,
  FlatList,
  Modal,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { ActionMenuModal, MenuItem } from "../components/ActionMenuModal";
import { EmptyState } from "../components/EmptyState";
import { NoteCard } from "../components/NoteCard";
import { useTheme } from "../context/ThemeContext";
import { Note } from "../db/database";
import { useNotes } from "../hooks/useNotes";

interface TrashScreenProps {
  visible: boolean;
  onClose: () => void;
}

export function TrashScreen({ visible, onClose }: TrashScreenProps) {
  const { isDark } = useTheme();
  const {
    deletedNotes,
    fetchDeletedNotes,
    restoreNote,
    permanentlyDeleteNote,
    emptyTrash,
  } = useNotes();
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
            Trash
          </Text>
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
        </View>

        <FlatList
          data={deletedNotes}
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
          ListEmptyComponent={<EmptyState isTrash />}
        />

        <ActionMenuModal
          visible={menuVisible}
          onClose={() => setMenuVisible(false)}
          menuItems={menuItems}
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
  emptyTrashBtn: {
    fontSize: 16,
    fontFamily: "Inter-SemiBold",
    color: "#FF3B30",
  },
  listContent: {
    padding: 20,
  },
});
