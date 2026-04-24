import {
  Bold,
  Heading1,
  Heading2,
  Italic,
  List,
  ListOrdered,
  MoreVertical,
  X,
} from "lucide-react-native";
import React from "react";
import {
  KeyboardAvoidingView,
  Modal,
  Platform,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useTheme } from "../context/ThemeContext";

interface NoteEditorModalProps {
  visible: boolean;
  onClose: () => void;
  onSave: () => void;
  title: string;
  setTitle: (text: string) => void;
  content: string;
  setContent: (text: string) => void;
  tags: string;
  setTags: (text: string) => void;
  selectedNoteId: number | null;
  onMorePress: () => void;
  selection: { start: number; end: number };
  setSelection: (selection: { start: number; end: number }) => void;
  contentInputRef: React.RefObject<TextInput | null>;
  applyFormatting: (prefix: string, suffix?: string) => void;
}

export const NoteEditorModal = ({
  visible,
  onClose,
  onSave,
  title,
  setTitle,
  content,
  setContent,
  tags,
  setTags,
  selectedNoteId,
  onMorePress,
  selection,
  setSelection,
  contentInputRef,
  applyFormatting,
}: NoteEditorModalProps) => {
  const { isDark } = useTheme();

  return (
    <Modal
      visible={visible}
      animationType="slide"
      presentationStyle="pageSheet"
      onRequestClose={onClose}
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
            <TouchableOpacity onPress={onClose} style={styles.modalCloseBtn}>
              <X color={isDark ? "#FFFFFF" : "#333"} size={24} />
            </TouchableOpacity>
          </View>

          <View style={styles.modalHeaderRight}>
            {selectedNoteId !== null && (
              <TouchableOpacity onPress={onMorePress} style={styles.moreBtn}>
                <MoreVertical color={isDark ? "#FFFFFF" : "#333"} size={22} />
              </TouchableOpacity>
            )}
            <TouchableOpacity
              onPress={onSave}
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

        <View style={{ flex: 1 }}>
          <TextInput
            placeholder="Title"
            placeholderTextColor={isDark ? "#48484A" : "#999"}
            style={[styles.titleInput, isDark && { color: "#FFFFFF" }]}
            value={title}
            onChangeText={setTitle}
            autoFocus
          />

          <TextInput
            placeholder="Tags (comma separated)"
            placeholderTextColor={isDark ? "#48484A" : "#999"}
            style={[styles.tagsInput, isDark && { color: "#8E8E93" }]}
            value={tags}
            onChangeText={setTags}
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
        </View>

        <KeyboardAvoidingView
          behavior={Platform.OS === "ios" ? "padding" : undefined}
          keyboardVerticalOffset={Platform.OS === "ios" ? 0 : 0}
        >
          <View
            style={[
              styles.toolbar,
              isDark && {
                backgroundColor: "#2C2C2E",
                borderTopColor: "#3A3A3C",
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
      </SafeAreaView>
    </Modal>
  );
};

const styles = StyleSheet.create({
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
  titleInput: {
    fontSize: 26,
    fontFamily: "Inter-Bold",
    color: "#1A1A1A",
    paddingHorizontal: 20,
    marginTop: 20,
    marginBottom: 10,
  },
  tagsInput: {
    fontSize: 14,
    fontFamily: "Inter-Medium",
    color: "#8E8E93",
    paddingHorizontal: 20,
    marginBottom: 15,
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
    borderTopWidth: 1,
    borderTopColor: "#F1F3F5",
    alignItems: "center",
  },
  toolbarBtn: {
    padding: 8,
    marginRight: 10,
  },
});
