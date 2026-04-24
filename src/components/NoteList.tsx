import React from "react";
import { FlatList, StyleSheet, View } from "react-native";
import { Note } from "../db/database";
import { EmptyState } from "./EmptyState";
import { NoteCard } from "./NoteCard";

interface NoteListProps {
  data: Note[];
  onNotePress: (note: Note) => void;
  onNoteActionPress?: (note: Note) => void;
  searchQuery?: string;
  isArchived?: boolean;
  isTrash?: boolean;
  layout?: "list" | "grid";
  contentContainerStyle?: any;
}

export const NoteList = ({
  data,
  onNotePress,
  onNoteActionPress,
  searchQuery,
  isArchived,
  isTrash,
  layout = "list",
  contentContainerStyle,
}: NoteListProps) => {
  const leftColumn = data.filter((_, i) => i % 2 === 0);
  const rightColumn = data.filter((_, i) => i % 2 !== 0);

  const renderNote = (item: Note) => (
    <NoteCard
      key={item.id}
      item={item}
      onPress={onNotePress}
      onActionPress={onNoteActionPress}
      isArchived={isArchived || isTrash}
    />
  );

  if (data.length === 0) {
    return (
      <EmptyState
        searchQuery={searchQuery}
        isArchived={isArchived}
        isTrash={isTrash}
      />
    );
  }

  return (
    <FlatList
      data={(layout === "grid" ? [1] : data) as any}
      keyExtractor={(item, index) =>
        layout === "grid" ? "masonry-root" : (item as any).id.toString()
      }
      renderItem={({ item }) =>
        layout === "grid" ? (
          <View style={styles.masonryContainer}>
            <View style={styles.column}>{leftColumn.map(renderNote)}</View>
            <View style={styles.column}>{rightColumn.map(renderNote)}</View>
          </View>
        ) : (
          renderNote(item)
        )
      }
      contentContainerStyle={[styles.listContent, contentContainerStyle]}
      showsVerticalScrollIndicator={false}
    />
  );
};

const styles = StyleSheet.create({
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
});
