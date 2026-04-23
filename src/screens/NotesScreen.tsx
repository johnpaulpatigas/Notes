import { Plus, Trash2, X } from "lucide-react-native";
import React, { useState } from "react";
import {
  FlatList,
  Modal,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { useNotes } from "../hooks/useNotes";

export function NotesScreen() {
  const [modalVisible, setModalVisible] = useState(false);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const { notes, addNote, deleteNote } = useNotes();

  const handleSave = () => {
    if (title || content) {
      addNote(title, content);
      setTitle("");
      setContent("");
      setModalVisible(false);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Notes</Text>

      <FlatList
        data={notes}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <View style={styles.noteCard}>
            <View style={{ flex: 1 }}>
              <Text style={styles.noteTitle}>{item.title}</Text>
              <Text style={styles.noteContent}>{item.content}</Text>
            </View>
            <TouchableOpacity onPress={() => deleteNote(item.id)}>
              <Trash2 color="#ff4444" size={20} />
            </TouchableOpacity>
          </View>
        )}
      />

      <TouchableOpacity
        style={styles.fab}
        onPress={() => setModalVisible(true)}
      >
        <Plus color="white" size={30} />
      </TouchableOpacity>

      <Modal visible={modalVisible} animationType="slide">
        <View style={styles.modalContent}>
          <View style={styles.modalHeader}>
            <TouchableOpacity onPress={() => setModalVisible(false)}>
              <X color="black" size={24} />
            </TouchableOpacity>
            <TouchableOpacity onPress={handleSave}>
              <Text style={styles.saveBtn}>Save</Text>
            </TouchableOpacity>
          </View>
          <TextInput
            placeholder="Title"
            style={styles.titleInput}
            value={title}
            onChangeText={setTitle}
          />
          <TextInput
            placeholder="Start typing..."
            style={styles.contentInput}
            multiline
            value={content}
            onChangeText={setContent}
          />
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 60,
    paddingHorizontal: 20,
    backgroundColor: "#f8f9fa",
  },
  header: { fontSize: 28, fontWeight: "bold", marginBottom: 20 },
  noteCard: {
    backgroundColor: "white",
    padding: 15,
    borderRadius: 12,
    marginBottom: 12,
    flexDirection: "row",
    alignItems: "center",
  },
  noteTitle: { fontSize: 18, fontWeight: "600" },
  noteContent: { color: "#666", marginTop: 4 },
  fab: {
    position: "absolute",
    bottom: 30,
    right: 30,
    backgroundColor: "#007AFF",
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: "center",
    alignItems: "center",
  },
  modalContent: { flex: 1, padding: 20, paddingTop: 50 },
  modalHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 20,
  },
  saveBtn: { color: "#007AFF", fontSize: 18, fontWeight: "bold" },
  titleInput: { fontSize: 24, fontWeight: "bold", marginBottom: 20 },
  contentInput: { fontSize: 18, flex: 1, textAlignVertical: "top" },
});
