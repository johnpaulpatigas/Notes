import { Archive, Pin, PinOff, Trash2, Undo } from "lucide-react-native";
import { MenuItem } from "../components/ActionMenuModal";
import { Note } from "../db/database";

interface UseNoteMenuOptions {
  note: Note | null;
  context: "active" | "archive" | "trash";
  onTogglePin?: () => void;
  onToggleArchive?: () => void;
  onRestore?: () => void;
  onDeleteRequest?: () => void;
}

export function useNoteMenu({
  note,
  context,
  onTogglePin,
  onToggleArchive,
  onRestore,
  onDeleteRequest,
}: UseNoteMenuOptions): MenuItem[] {
  if (!note) return [];

  const items: MenuItem[] = [];

  if (context === "active") {
    items.push({
      label: note.is_pinned ? "Unpin Note" : "Pin Note",
      icon: note.is_pinned ? PinOff : Pin,
      onPress: () => onTogglePin?.(),
    });
    items.push({
      label: "Archive",
      icon: Archive,
      onPress: () => onToggleArchive?.(),
    });
    items.push({
      label: "Delete Note",
      icon: Trash2,
      onPress: () => onDeleteRequest?.(),
      isDanger: true,
    });
  } else if (context === "archive") {
    items.push({
      label: "Restore from Archive",
      icon: Undo,
      onPress: () => onToggleArchive?.(),
    });
    items.push({
      label: "Delete Note",
      icon: Trash2,
      onPress: () => onDeleteRequest?.(),
      isDanger: true,
    });
  } else if (context === "trash") {
    items.push({
      label: "Restore Note",
      icon: Undo,
      onPress: () => onRestore?.(),
    });
    items.push({
      label: "Delete Permanently",
      icon: Trash2,
      onPress: () => onDeleteRequest?.(),
      isDanger: true,
    });
  }

  return items;
}
