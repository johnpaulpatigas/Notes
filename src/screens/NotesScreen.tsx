import { useFocusEffect } from "@react-navigation/native";
import { Archive, Pin, PinOff, Plus, Trash2 } from "lucide-react-native";
import React, { useCallback, useRef, useState } from "react";
import {
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { ActionMenuModal, MenuItem } from "../components/ActionMenuModal";
import { ConfirmDeleteModal } from "../components/ConfirmDeleteModal";
import { NoteEditorModal } from "../components/NoteEditorModal";
import { NoteList } from "../components/NoteList";
import { SearchBar } from "../components/SearchBar";
import { useTheme } from "../context/ThemeContext";
import { Note } from "../db/database";
import { useNoteActions } from "../hooks/useNoteActions";
import { useNotesData } from "../hooks/useNotesData";

export function NotesScreen() {
  const { isDark, layout } = useTheme();
  const [modalVisible, setModalVisible] = useState(false);
  const [menuVisible, setMenuVisible] = useState(false);
  const [deleteConfirmVisible, setDeleteConfirmVisible] = useState(false);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedNoteId, setSelectedNoteId] = useState<number | null>(null);
  const [selectedNotePinned, setSelectedNotePinned] = useState(false);
  const [selectedNoteArchived, setSelectedNoteArchived] = useState(false);
  const [tags, setTags] = useState("");
  const [selection, setSelection] = useState({ start: 0, end: 0 });
  const contentInputRef = useRef<TextInput>(null);

  const { notes, fetchNotes } = useNotesData();
  const { addNote, updateNote, deleteNote, togglePin, toggleArchive } =
    useNoteActions({
      onSuccess: () => fetchNotes(false),
    });

  const applyFormatting = (prefix: string, suffix: string = prefix) => {
    const selectedText = content.substring(selection.start, selection.end);
    const beforeText = content.substring(0, selection.start);
    const afterText = content.substring(selection.end);

    let newContent = "";

    if (
      prefix === "- " ||
      prefix === "1. " ||
      prefix === "# " ||
      prefix === "## "
    ) {
      const lines = content.split("\n");
      let currentPos = 0;
      let targetLineIndex = -1;

      for (let i = 0; i < lines.length; i++) {
        const lineStart = currentPos;
        const lineEnd = currentPos + lines[i].length;
        if (selection.start >= lineStart && selection.start <= lineEnd) {
          targetLineIndex = i;
          break;
        }
        currentPos += lines[i].length + 1;
      }

      if (targetLineIndex !== -1) {
        if (lines[targetLineIndex].startsWith(prefix)) {
          lines[targetLineIndex] = lines[targetLineIndex].substring(
            prefix.length,
          );
        } else {
          lines[targetLineIndex] = prefix + lines[targetLineIndex];
        }
        newContent = lines.join("\n");
      }
    } else {
      const isFormatted =
        beforeText.endsWith(prefix) && afterText.startsWith(suffix);

      if (isFormatted) {
        newContent =
          beforeText.substring(0, beforeText.length - prefix.length) +
          selectedText +
          afterText.substring(suffix.length);
      } else {
        newContent = beforeText + prefix + selectedText + suffix + afterText;
      }
    }

    if (newContent) {
      setContent(newContent);
      setTimeout(() => {
        contentInputRef.current?.focus();
      }, 50);
    }
  };

  useFocusEffect(
    useCallback(() => {
      fetchNotes(false);
    }, [fetchNotes]),
  );

  const handleSave = () => {
    if (title.trim() || content.trim()) {
      if (selectedNoteId !== null) {
        updateNote(selectedNoteId, title, content, tags);
      } else {
        addNote(title, content, tags);
      }
      closeModal();
    }
  };

  const confirmDelete = () => {
    if (selectedNoteId !== null) {
      deleteNote(selectedNoteId);
      setDeleteConfirmVisible(false);
      closeModal();
    }
  };

  const handleTogglePin = () => {
    if (selectedNoteId !== null) {
      togglePin(selectedNoteId, selectedNotePinned);
      setSelectedNotePinned(!selectedNotePinned);
      setMenuVisible(false);
    }
  };

  const handleToggleArchive = () => {
    if (selectedNoteId !== null) {
      toggleArchive(selectedNoteId, selectedNoteArchived);
      setMenuVisible(false);
      closeModal();
    }
  };

  const openModal = (note?: Note) => {
    if (note) {
      setSelectedNoteId(note.id);
      setTitle(note.title);
      setContent(note.content);
      setTags(note.tags || "");
      setSelectedNotePinned(!!note.is_pinned);
      setSelectedNoteArchived(!!note.is_archived);
    } else {
      setSelectedNoteId(null);
      setTitle("");
      setContent("");
      setTags("");
      setSelectedNotePinned(false);
      setSelectedNoteArchived(false);
    }
    setModalVisible(true);
  };

  const closeModal = () => {
    setModalVisible(false);
    setSelectedNoteId(null);
    setTitle("");
    setContent("");
    setTags("");
    setSelectedNotePinned(false);
    setSelectedNoteArchived(false);
  };

  const filteredNotes = notes.filter(
    (note) =>
      note.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      note.content.toLowerCase().includes(searchQuery.toLowerCase()) ||
      note.tags?.toLowerCase().includes(searchQuery.toLowerCase()),
  );

  const leftColumn = filteredNotes.filter((_, i) => i % 2 === 0);
  const rightColumn = filteredNotes.filter((_, i) => i % 2 !== 0);

  const menuItems: MenuItem[] = [
    ...(!selectedNoteArchived
      ? [
          {
            label: selectedNotePinned ? "Unpin Note" : "Pin Note",
            icon: selectedNotePinned ? PinOff : Pin,
            onPress: handleTogglePin,
          },
        ]
      : []),
    {
      label: selectedNoteArchived ? "Restore from Archive" : "Archive",
      icon: Archive,
      onPress: handleToggleArchive,
    },
    {
      label: "Delete Note",
      icon: Trash2,
      onPress: () => setDeleteConfirmVisible(true),
      isDanger: true,
    },
  ];

  return (
    <SafeAreaView
      style={[styles.container, isDark && { backgroundColor: "#000000" }]}
    >
      <StatusBar barStyle={isDark ? "light-content" : "dark-content"} />
      <View style={styles.headerContainer}>
        <Text style={[styles.headerTitle, isDark && { color: "#FFFFFF" }]}>
          My Notes
        </Text>
        <SearchBar searchQuery={searchQuery} setSearchQuery={setSearchQuery} />
      </View>

      <View style={{ flex: 1 }}>
        <NoteList
          data={filteredNotes}
          onNotePress={openModal}
          searchQuery={searchQuery}
          layout={layout}
        />
      </View>

      <TouchableOpacity
        style={[styles.fab, isDark && { backgroundColor: "#FFFFFF" }]}
        activeOpacity={0.8}
        onPress={() => openModal()}
      >
        <Plus color={isDark ? "#000000" : "white"} size={32} />
      </TouchableOpacity>

      <NoteEditorModal
        visible={modalVisible}
        onClose={closeModal}
        onSave={handleSave}
        title={title}
        setTitle={setTitle}
        content={content}
        setContent={setContent}
        tags={tags}
        setTags={setTags}
        selectedNoteId={selectedNoteId}
        onMorePress={() => setMenuVisible(true)}
        selection={selection}
        setSelection={setSelection}
        contentInputRef={contentInputRef}
        applyFormatting={applyFormatting}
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
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F8F9FA",
  },
  headerContainer: {
    paddingHorizontal: 20,
    paddingVertical: 15,
  },
  headerTitle: {
    fontSize: 32,
    fontFamily: "Inter-Bold",
    color: "#1A1A1A",
  },
  fab: {
    position: "absolute",
    bottom: 30,
    right: 25,
    backgroundColor: "#1A1A1A",
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: "center",
    alignItems: "center",
    elevation: 5,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
  },
});
