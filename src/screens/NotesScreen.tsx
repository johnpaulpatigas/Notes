import { useFocusEffect } from "@react-navigation/native";
import {
  Archive,
  Bold,
  CircleX,
  Heading1,
  Heading2,
  Italic,
  List,
  ListOrdered,
  MoreVertical,
  NotebookPen,
  Pin,
  PinOff,
  Plus,
  Search,
  Trash2,
  X,
} from "lucide-react-native";
import React, { useCallback, useRef, useState } from "react";
import {
  FlatList,
  KeyboardAvoidingView,
  Modal,
  Platform,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { MarkdownText } from "../components/MarkdownText";
import { useTheme } from "../context/ThemeContext";
import { useNotes } from "../hooks/useNotes";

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
  const [selection, setSelection] = useState({ start: 0, end: 0 });
  const contentInputRef = useRef<TextInput>(null);

  const {
    notes,
    addNote,
    updateNote,
    deleteNote,
    togglePin,
    toggleArchive,
    fetchNotes,
  } = useNotes();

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
        updateNote(selectedNoteId, title, content);
      } else {
        addNote(title, content);
      }
      closeModal();
    }
  };

  const handleDelete = () => {
    setDeleteConfirmVisible(true);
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

  const openModal = (note?: any) => {
    if (note) {
      setSelectedNoteId(note.id);
      setTitle(note.title);
      setContent(note.content);
      setSelectedNotePinned(!!note.is_pinned);
      setSelectedNoteArchived(!!note.is_archived);
    } else {
      setSelectedNoteId(null);
      setTitle("");
      setContent("");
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
    setSelectedNotePinned(false);
    setSelectedNoteArchived(false);
  };

  const filteredNotes = notes.filter(
    (note) =>
      note.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      note.content.toLowerCase().includes(searchQuery.toLowerCase()),
  );

  const renderEmptyState = () => (
    <View style={styles.emptyContainer}>
      {searchQuery ? (
        <>
          <Search
            size={64}
            color={isDark ? "#3A3A3C" : "#ccc"}
            strokeWidth={1.5}
          />
          <Text style={[styles.emptyText, isDark && { color: "#8E8E93" }]}>
            No results found
          </Text>
          <Text style={[styles.emptySubtext, isDark && { color: "#48484A" }]}>
            Try searching for something else.
          </Text>
        </>
      ) : (
        <>
          <NotebookPen
            size={64}
            color={isDark ? "#3A3A3C" : "#ccc"}
            strokeWidth={1.5}
          />
          <Text style={[styles.emptyText, isDark && { color: "#8E8E93" }]}>
            No notes yet
          </Text>
          <Text style={[styles.emptySubtext, isDark && { color: "#48484A" }]}>
            Tap the + button to create your first note.
          </Text>
        </>
      )}
    </View>
  );

  const renderNote = (item: any) => (
    <TouchableOpacity
      key={item.id}
      style={[
        styles.noteCard,
        isDark && { backgroundColor: "#1C1C1E", borderColor: "#3A3A3C" },
      ]}
      activeOpacity={0.7}
      onPress={() => openModal(item)}
    >
      <View style={styles.noteContentWrapper}>
        <View style={styles.noteHeaderRow}>
          {item.title ? (
            <Text
              style={[styles.noteTitle, isDark && { color: "#FFFFFF" }]}
              numberOfLines={2}
            >
              {item.title}
            </Text>
          ) : null}
          {item.is_pinned ? (
            <Pin
              size={14}
              color={isDark ? "#FFFFFF" : "#1A1A1A"}
              style={styles.pinIcon}
            />
          ) : null}
        </View>
        <MarkdownText
          text={item.content}
          style={[styles.noteContent, isDark && { color: "#E5E5EA" }]}
          isDark={isDark}
          numberOfLines={8}
        />
      </View>
      <View
        style={[styles.noteFooter, isDark && { borderTopColor: "#3A3A3C" }]}
      >
        <Text style={[styles.noteDate, isDark && { color: "#8E8E93" }]}>
          {new Date(item.updated_at).toLocaleDateString(undefined, {
            month: "short",
            day: "numeric",
          })}
        </Text>
      </View>
    </TouchableOpacity>
  );

  const leftColumn = filteredNotes.filter((_, i) => i % 2 === 0);
  const rightColumn = filteredNotes.filter((_, i) => i % 2 !== 0);

  return (
    <SafeAreaView
      style={[styles.container, isDark && { backgroundColor: "#000000" }]}
    >
      <StatusBar barStyle={isDark ? "light-content" : "dark-content"} />
      <View style={styles.headerContainer}>
        <Text style={[styles.headerTitle, isDark && { color: "#FFFFFF" }]}>
          My Notes
        </Text>
        <View style={styles.searchContainer}>
          <View
            style={[
              styles.searchBar,
              isDark && { backgroundColor: "#1C1C1E", borderColor: "#3A3A3C" },
            ]}
          >
            <Search
              size={18}
              color={isDark ? "#8E8E93" : "#6C757D"}
              style={styles.searchIcon}
            />
            <TextInput
              placeholder="Search notes..."
              placeholderTextColor={isDark ? "#48484A" : "#adb5bd"}
              style={[styles.searchInput, isDark && { color: "#FFFFFF" }]}
              value={searchQuery}
              onChangeText={setSearchQuery}
            />
            {searchQuery ? (
              <TouchableOpacity onPress={() => setSearchQuery("")}>
                <CircleX
                  size={18}
                  color={isDark ? "#8E8E93" : "#6C757D"}
                  style={styles.clearIcon}
                />
              </TouchableOpacity>
            ) : null}
          </View>
        </View>
      </View>

      {filteredNotes.length === 0 ? (
        <View style={{ flex: 1, justifyContent: "center" }}>
          {renderEmptyState()}
        </View>
      ) : (
        <View style={{ flex: 1 }}>
          <FlatList
            data={(layout === "grid" ? [1] : filteredNotes) as any}
            keyExtractor={(item, index) =>
              layout === "grid" ? "masonry-root" : (item as any).id.toString()
            }
            renderItem={({ item }) =>
              layout === "grid" ? (
                <View style={styles.masonryContainer}>
                  <View style={styles.column}>
                    {leftColumn.map(renderNote)}
                  </View>
                  <View style={styles.column}>
                    {rightColumn.map(renderNote)}
                  </View>
                </View>
              ) : (
                renderNote(item)
              )
            }
            contentContainerStyle={styles.listContent}
            showsVerticalScrollIndicator={false}
          />
        </View>
      )}

      <TouchableOpacity
        style={[styles.fab, isDark && { backgroundColor: "#FFFFFF" }]}
        activeOpacity={0.8}
        onPress={() => openModal()}
      >
        <Plus color={isDark ? "#000000" : "white"} size={32} />
      </TouchableOpacity>

      <Modal
        visible={modalVisible}
        animationType="slide"
        presentationStyle="pageSheet"
        onRequestClose={closeModal}
      >
        <SafeAreaView
          style={[
            styles.modalContainer,
            isDark && { backgroundColor: "#1C1C1E" },
          ]}
        >
          <View
            style={[
              styles.modalHeader,
              isDark && { borderBottomColor: "#3A3A3C" },
            ]}
          >
            <View style={styles.modalHeaderLeft}>
              <TouchableOpacity
                onPress={closeModal}
                style={styles.modalCloseBtn}
              >
                <X color={isDark ? "#FFFFFF" : "#333"} size={24} />
              </TouchableOpacity>
            </View>

            <View style={styles.modalHeaderRight}>
              {selectedNoteId !== null && (
                <TouchableOpacity
                  onPress={() => setMenuVisible(true)}
                  style={styles.moreBtn}
                >
                  <MoreVertical color={isDark ? "#FFFFFF" : "#333"} size={22} />
                </TouchableOpacity>
              )}
              <TouchableOpacity
                onPress={handleSave}
                style={[
                  styles.saveBtn,
                  isDark && { backgroundColor: "#FFFFFF" },
                  !title.trim() &&
                    !content.trim() &&
                    (isDark
                      ? { backgroundColor: "#3A3A3C" }
                      : styles.saveBtnDisabled),
                ]}
                disabled={!title.trim() && !content.trim()}
              >
                <Text
                  style={[styles.saveBtnText, isDark && { color: "#000000" }]}
                >
                  Save
                </Text>
              </TouchableOpacity>
            </View>
          </View>

          <KeyboardAvoidingView
            behavior={Platform.OS === "ios" ? "padding" : "height"}
            style={{ flex: 1 }}
          >
            <TextInput
              placeholder="Title"
              placeholderTextColor={isDark ? "#48484A" : "#999"}
              style={[styles.titleInput, isDark && { color: "#FFFFFF" }]}
              value={title}
              onChangeText={setTitle}
              autoFocus
            />

            <TextInput
              ref={contentInputRef}
              placeholder="Start typing your thoughts..."
              placeholderTextColor={isDark ? "#3A3A3C" : "#BBB"}
              style={[styles.contentInput, isDark && { color: "#E5E5EA" }]}
              multiline
              value={content}
              onChangeText={setContent}
              onSelectionChange={(e) => setSelection(e.nativeEvent.selection)}
              textAlignVertical="top"
            />

            <View
              style={[
                styles.toolbar,
                isDark && {
                  backgroundColor: "#2C2C2E",
                  borderTopColor: "#3A3A3C",
                  borderBottomWidth: 0,
                  borderTopWidth: 1,
                },
              ]}
            >
              <TouchableOpacity
                onPress={() => applyFormatting("**")}
                style={styles.toolbarBtn}
              >
                <Bold size={20} color={isDark ? "#FFFFFF" : "#333"} />
              </TouchableOpacity>
              <TouchableOpacity
                onPress={() => applyFormatting("_")}
                style={styles.toolbarBtn}
              >
                <Italic size={20} color={isDark ? "#FFFFFF" : "#333"} />
              </TouchableOpacity>
              <TouchableOpacity
                onPress={() => applyFormatting("# ")}
                style={styles.toolbarBtn}
              >
                <Heading1 size={20} color={isDark ? "#FFFFFF" : "#333"} />
              </TouchableOpacity>
              <TouchableOpacity
                onPress={() => applyFormatting("## ")}
                style={styles.toolbarBtn}
              >
                <Heading2 size={20} color={isDark ? "#FFFFFF" : "#333"} />
              </TouchableOpacity>
              <TouchableOpacity
                onPress={() => applyFormatting("- ")}
                style={styles.toolbarBtn}
              >
                <List size={20} color={isDark ? "#FFFFFF" : "#333"} />
              </TouchableOpacity>
              <TouchableOpacity
                onPress={() => applyFormatting("1. ")}
                style={styles.toolbarBtn}
              >
                <ListOrdered size={20} color={isDark ? "#FFFFFF" : "#333"} />
              </TouchableOpacity>
            </View>
          </KeyboardAvoidingView>

          <Modal
            visible={menuVisible}
            transparent
            animationType="fade"
            onRequestClose={() => setMenuVisible(false)}
          >
            <TouchableOpacity
              style={styles.menuOverlay}
              activeOpacity={1}
              onPress={() => setMenuVisible(false)}
            >
              <View
                style={[
                  styles.menuContainer,
                  isDark && {
                    backgroundColor: "#1C1C1E",
                    borderColor: "#3A3A3C",
                  },
                ]}
              >
                {!selectedNoteArchived && (
                  <TouchableOpacity
                    style={[styles.menuItem, styles.menuItemBorder]}
                    onPress={handleTogglePin}
                  >
                    {selectedNotePinned ? (
                      <PinOff
                        color={isDark ? "#FFFFFF" : "#1A1A1A"}
                        size={20}
                      />
                    ) : (
                      <Pin color={isDark ? "#FFFFFF" : "#1A1A1A"} size={20} />
                    )}
                    <Text
                      style={[
                        styles.menuItemText,
                        isDark && { color: "#FFFFFF" },
                      ]}
                    >
                      {selectedNotePinned ? "Unpin Note" : "Pin Note"}
                    </Text>
                  </TouchableOpacity>
                )}

                <TouchableOpacity
                  style={[styles.menuItem, styles.menuItemBorder]}
                  onPress={handleToggleArchive}
                >
                  <Archive color={isDark ? "#FFFFFF" : "#1A1A1A"} size={20} />
                  <Text
                    style={[
                      styles.menuItemText,
                      isDark && { color: "#FFFFFF" },
                    ]}
                  >
                    {selectedNoteArchived ? "Unarchive Note" : "Archive Note"}
                  </Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={styles.menuItem}
                  onPress={() => {
                    setMenuVisible(false);
                    handleDelete();
                  }}
                >
                  <Trash2 color="#FF3B30" size={20} />
                  <Text style={styles.menuItemTextDanger}>Delete Note</Text>
                </TouchableOpacity>
              </View>
            </TouchableOpacity>
          </Modal>
          <Modal
            visible={deleteConfirmVisible}
            transparent
            animationType="slide"
            onRequestClose={() => setDeleteConfirmVisible(false)}
          >
            <TouchableOpacity
              style={styles.menuOverlay}
              activeOpacity={1}
              onPress={() => setDeleteConfirmVisible(false)}
            >
              <View style={styles.confirmContainer}>
                <View
                  style={[
                    styles.menuContainer,
                    isDark && {
                      backgroundColor: "#1C1C1E",
                      borderColor: "#3A3A3C",
                    },
                  ]}
                >
                  <View style={styles.confirmHeader}>
                    <Text
                      style={[
                        styles.confirmTitle,
                        isDark && { color: "#8E8E93" },
                      ]}
                    >
                      Are you sure you want to delete this note?
                    </Text>
                  </View>
                  <TouchableOpacity
                    style={[styles.menuItem, styles.confirmDeleteBtn]}
                    onPress={confirmDelete}
                  >
                    <Text
                      style={[styles.menuItemTextDanger, { marginLeft: 0 }]}
                    >
                      Delete Note
                    </Text>
                  </TouchableOpacity>
                </View>

                <TouchableOpacity
                  style={[
                    styles.cancelBtn,
                    isDark && { backgroundColor: "#1C1C1E" },
                  ]}
                  onPress={() => setDeleteConfirmVisible(false)}
                >
                  <Text
                    style={[
                      styles.cancelBtnText,
                      isDark && { color: "#FFFFFF" },
                    ]}
                  >
                    Cancel
                  </Text>
                </TouchableOpacity>
              </View>
            </TouchableOpacity>
          </Modal>
        </SafeAreaView>
      </Modal>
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
  headerSubtitle: {
    fontSize: 14,
    fontFamily: "Inter-Medium",
    color: "#6C757D",
    marginTop: 2,
  },
  searchContainer: {
    marginTop: 15,
  },
  searchBar: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderWidth: 1,
    borderColor: "rgba(0,0,0,0.05)",
  },
  searchIcon: {
    marginRight: 8,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
    fontFamily: "Inter-Regular",
    color: "#1A1A1A",
    paddingVertical: Platform.OS === "ios" ? 4 : 0,
  },
  clearIcon: {
    marginLeft: 8,
  },
  listContent: {
    padding: 10,
    paddingBottom: 100,
  },
  masonryContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  column: {
    flex: 1,
    marginHorizontal: 6,
  },
  noteCard: {
    backgroundColor: "#FFFFFF",
    padding: 16,
    borderRadius: 20,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: "rgba(0,0,0,0.03)",
    ...Platform.select({
      ios: {
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.04,
        shadowRadius: 4,
      },
      android: {
        elevation: 2,
      },
    }),
  },
  noteContentWrapper: {
    marginBottom: 12,
  },
  noteHeaderRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    justifyContent: "space-between",
  },
  pinIcon: {
    marginTop: 4,
    marginLeft: 8,
  },
  noteTitle: {
    fontSize: 17,
    fontFamily: "Inter-Bold",
    color: "#1A1A1A",
    marginBottom: 6,
    flex: 1,
  },
  noteContent: {
    fontSize: 14,
    fontFamily: "Inter-Regular",
    color: "#495057",
    lineHeight: 20,
  },
  noteFooter: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 4,
    borderTopWidth: 1,
    borderTopColor: "rgba(0,0,0,0.05)",
    paddingTop: 10,
  },
  noteDate: {
    fontSize: 11,
    fontFamily: "Inter-Medium",
    color: "#adb5bd",
  },
  deleteButton: {
    padding: 2,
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
  emptyContainer: {
    alignItems: "center",
    justifyContent: "center",
    marginTop: 40,
  },
  emptyText: {
    fontSize: 18,
    fontFamily: "Inter-SemiBold",
    color: "#adb5bd",
    marginTop: 16,
  },
  emptySubtext: {
    fontSize: 14,
    fontFamily: "Inter-Regular",
    color: "#ced4da",
    marginTop: 8,
    textAlign: "center",
    paddingHorizontal: 40,
  },
  modalContainer: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },
  modalHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: "#F1F3F5",
  },
  modalHeaderLeft: {
    flexDirection: "row",
    alignItems: "center",
  },
  modalCloseBtn: {
    padding: 4,
    marginRight: 15,
  },
  modalDeleteBtn: {
    padding: 4,
  },
  saveBtn: {
    backgroundColor: "#1A1A1A",
    paddingHorizontal: 18,
    paddingVertical: 8,
    borderRadius: 25,
  },
  saveBtnDisabled: {
    backgroundColor: "#E9ECEF",
  },
  saveBtnText: {
    color: "white",
    fontSize: 14,
    fontFamily: "Inter-SemiBold",
  },
  modalHeaderRight: {
    flexDirection: "row",
    alignItems: "center",
  },
  moreBtn: {
    padding: 8,
    marginRight: 10,
  },
  menuOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.4)",
    justifyContent: "flex-end",
    paddingBottom: Platform.OS === "ios" ? 40 : 20,
    paddingHorizontal: 20,
  },
  menuContainer: {
    backgroundColor: "#FFFFFF",
    borderRadius: 20,
    overflow: "hidden",
    borderWidth: 1,
    borderColor: "rgba(0,0,0,0.05)",
  },
  menuItem: {
    flexDirection: "row",
    alignItems: "center",
    padding: 20,
    backgroundColor: "transparent",
  },
  menuItemBorder: {
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: "rgba(0,0,0,0.05)",
  },
  menuItemText: {
    fontSize: 17,
    fontFamily: "Inter-Medium",
    color: "#1A1A1A",
    marginLeft: 12,
  },
  menuItemTextDanger: {
    color: "#FF3B30",
    fontSize: 17,
    fontFamily: "Inter-SemiBold",
    marginLeft: 12,
  },
  confirmContainer: {
    width: "100%",
  },
  confirmHeader: {
    padding: 16,
    alignItems: "center",
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: "rgba(0,0,0,0.05)",
  },
  confirmTitle: {
    fontSize: 13,
    color: "#8E8E93",
    textAlign: "center",
    fontFamily: "Inter-Medium",
  },
  confirmDeleteBtn: {
    justifyContent: "center",
    paddingVertical: 18,
  },
  cancelBtn: {
    backgroundColor: "#FFFFFF",
    borderRadius: 14,
    paddingVertical: 16,
    alignItems: "center",
    marginTop: 8,
  },
  cancelBtnText: {
    fontSize: 17,
    fontFamily: "Inter-SemiBold",
    color: "#1A1A1A",
  },
  titleInput: {
    fontSize: 26,
    fontFamily: "Inter-Bold",
    color: "#1A1A1A",
    paddingHorizontal: 20,
    marginTop: 20,
    marginBottom: 10,
  },
  contentInput: {
    fontSize: 17,
    fontFamily: "Inter-Regular",
    color: "#495057",
    paddingHorizontal: 20,
    flex: 1,
    lineHeight: 26,
  },
  toolbar: {
    flexDirection: "row",
    backgroundColor: "#F8F9FA",
    paddingHorizontal: 15,
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: "#F1F3F5",
    alignItems: "center",
  },
  toolbarBtn: {
    padding: 8,
    marginRight: 10,
  },
});
