import { MoreVertical, Pin } from "lucide-react-native";
import React from "react";
import {
  Platform,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { useTheme } from "../context/ThemeContext";
import { Note } from "../db/database";
import { MarkdownText } from "./MarkdownText";

interface NoteCardProps {
  item: Note;
  onPress: (note: Note) => void;
  onActionPress?: (note: Note) => void;
  isArchived?: boolean;
}

export const NoteCard = ({
  item,
  onPress,
  onActionPress,
  isArchived,
}: NoteCardProps) => {
  const { isDark } = useTheme();

  if (isArchived) {
    return (
      <View
        style={[
          styles.archivedNoteCard,
          isDark && { backgroundColor: "#1C1C1E", borderColor: "#3A3A3C" },
        ]}
      >
        <TouchableOpacity
          style={styles.archivedNoteContent}
          onPress={() => onPress(item)}
        >
          {item.title ? (
            <Text
              style={[styles.archivedNoteTitle, isDark && { color: "#FFFFFF" }]}
            >
              {item.title}
            </Text>
          ) : null}
          <MarkdownText
            text={item.content}
            style={[styles.archivedNoteText, isDark && { color: "#8E8E93" }]}
            isDark={isDark}
            numberOfLines={2}
          />
          {item.tags ? (
            <View style={styles.tagContainer}>
              {item.tags
                .split(",")
                .filter((tag) => tag.trim().length > 0)
                .map((tag, index) => (
                  <View
                    key={index}
                    style={[
                      styles.tagPill,
                      isDark && { backgroundColor: "#2C2C2E" },
                    ]}
                  >
                    <Text
                      style={[styles.tagText, isDark && { color: "#8E8E93" }]}
                    >
                      {tag.trim()}
                    </Text>
                  </View>
                ))}
            </View>
          ) : null}
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => onActionPress?.(item)}
          style={styles.moreBtn}
        >
          <MoreVertical size={20} color={isDark ? "#FFFFFF" : "#1A1A1A"} />
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <TouchableOpacity
      style={[
        styles.noteCard,
        isDark && { backgroundColor: "#1C1C1E", borderColor: "#3A3A3C" },
      ]}
      activeOpacity={0.7}
      onPress={() => onPress(item)}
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
        {item.tags ? (
          <View style={styles.tagContainer}>
            {item.tags
              .split(",")
              .filter((tag) => tag.trim().length > 0)
              .map((tag, index) => (
                <View
                  key={index}
                  style={[
                    styles.tagPill,
                    isDark && { backgroundColor: "#2C2C2E" },
                  ]}
                >
                  <Text
                    style={[styles.tagText, isDark && { color: "#8E8E93" }]}
                  >
                    {tag.trim()}
                  </Text>
                </View>
              ))}
          </View>
        ) : null}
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
};

const styles = StyleSheet.create({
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
  archivedNoteCard: {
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
  archivedNoteContent: {
    flex: 1,
    marginRight: 10,
  },
  archivedNoteTitle: {
    fontSize: 16,
    fontFamily: "Inter-SemiBold",
    color: "#1A1A1A",
    marginBottom: 4,
  },
  archivedNoteText: {
    fontSize: 14,
    fontFamily: "Inter-Regular",
    color: "#6C757D",
  },
  moreBtn: {
    padding: 8,
  },
  tagContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    marginTop: 8,
  },
  tagPill: {
    backgroundColor: "#F2F2F7",
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
    marginRight: 6,
    marginBottom: 4,
  },
  tagText: {
    fontSize: 10,
    fontFamily: "Inter-SemiBold",
    color: "#8E8E93",
  },
});
