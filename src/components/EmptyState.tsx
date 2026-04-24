import { NotebookPen, Search } from "lucide-react-native";
import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { useTheme } from "../context/ThemeContext";

interface EmptyStateProps {
  searchQuery?: string;
  isArchived?: boolean;
  isTrash?: boolean;
}

export const EmptyState = ({
  searchQuery,
  isArchived,
  isTrash,
}: EmptyStateProps) => {
  const { isDark } = useTheme();

  if (!searchQuery) {
    if (isArchived) {
      return (
        <View style={styles.emptyContainer}>
          <Text style={[styles.emptyText, isDark && { color: "#48484A" }]}>
            Archive is empty
          </Text>
        </View>
      );
    }
    if (isTrash) {
      return (
        <View style={styles.emptyContainer}>
          <Text style={[styles.emptyText, isDark && { color: "#48484A" }]}>
            Trash is empty
          </Text>
        </View>
      );
    }
  }

  return (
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
};

const styles = StyleSheet.create({
  emptyContainer: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingBottom: 60,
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
});
