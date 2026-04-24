import { ArrowLeft, MoreVertical, Trash2, Undo } from "lucide-react-native";
import React, { useEffect, useState } from "react";
import {
  FlatList,
  Modal,
  Platform,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { MarkdownText } from "../components/MarkdownText";
import { useTheme } from "../context/ThemeContext";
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
  const [selectedNote, setSelectedNote] = useState<any>(null);
  const [menuVisible, setMenuVisible] = useState(false);
  const [deleteConfirmVisible, setDeleteConfirmVisible] = useState(false);

  useEffect(() => {
    if (visible) {
      fetchNotes(true);
    } else {
      fetchNotes(false);
    }
  }, [visible]);

  const handleAction = (note: any) => {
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

  const handleDelete = () => {
    setMenuVisible(false);
    setDeleteConfirmVisible(true);
  };

  const confirmDelete = () => {
    if (selectedNote) {
      deleteNote(selectedNote.id);
      setDeleteConfirmVisible(false);
      setSelectedNote(null);
    }
  };

  const renderArchivedNote = ({ item }: any) => (
    <View
      style={[
        styles.noteCard,
        isDark && { backgroundColor: "#1C1C1E", borderColor: "#3A3A3C" },
      ]}
    >
      <View style={styles.noteContent}>
        {item.title ? (
          <Text style={[styles.noteTitle, isDark && { color: "#FFFFFF" }]}>
            {item.title}
          </Text>
        ) : null}
        <MarkdownText
          text={item.content}
          style={[styles.noteText, isDark && { color: "#8E8E93" }]}
          isDark={isDark}
          numberOfLines={2}
        />
      </View>
      <TouchableOpacity
        onPress={() => handleAction(item)}
        style={styles.moreBtn}
      >
        <MoreVertical size={20} color={isDark ? "#FFFFFF" : "#1A1A1A"} />
      </TouchableOpacity>
    </View>
  );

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
          renderItem={renderArchivedNote}
          contentContainerStyle={styles.listContent}
          ListEmptyComponent={
            <View style={styles.emptyContainer}>
              <Text style={[styles.emptyText, isDark && { color: "#48484A" }]}>
                No archived notes
              </Text>
            </View>
          }
        />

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
              <TouchableOpacity
                style={[styles.menuItem, styles.menuItemBorder]}
                onPress={handleUnarchive}
              >
                <Undo color={isDark ? "#FFFFFF" : "#1A1A1A"} size={20} />
                <Text
                  style={[styles.menuItemText, isDark && { color: "#FFFFFF" }]}
                >
                  Unarchive Note
                </Text>
              </TouchableOpacity>

              <TouchableOpacity style={styles.menuItem} onPress={handleDelete}>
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
                    Are you sure you want to delete this archived note?
                  </Text>
                </View>
                <TouchableOpacity
                  style={[styles.menuItem, styles.confirmDeleteBtn]}
                  onPress={confirmDelete}
                >
                  <Text style={[styles.menuItemTextDanger, { marginLeft: 0 }]}>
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
                  style={[styles.cancelBtnText, isDark && { color: "#FFFFFF" }]}
                >
                  Cancel
                </Text>
              </TouchableOpacity>
            </View>
          </TouchableOpacity>
        </Modal>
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
  noteCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    borderWidth: 1,
    borderColor: "rgba(0,0,0,0.03)",
  },
  noteContent: {
    flex: 1,
    marginRight: 10,
  },
  noteTitle: {
    fontSize: 16,
    fontFamily: "Inter-SemiBold",
    color: "#1A1A1A",
    marginBottom: 4,
  },
  noteText: {
    fontSize: 14,
    fontFamily: "Inter-Regular",
    color: "#6C757D",
  },
  moreBtn: {
    padding: 8,
  },
  emptyContainer: {
    alignItems: "center",
    justifyContent: "center",
    marginTop: 100,
  },
  emptyText: {
    fontSize: 16,
    fontFamily: "Inter-Medium",
    color: "#adb5bd",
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
});
