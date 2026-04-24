import React from "react";
import {
  Modal,
  Platform,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { useTheme } from "../context/ThemeContext";

interface ConfirmDeleteModalProps {
  visible: boolean;
  onClose: () => void;
  onConfirm: () => void;
  title?: string;
}

export const ConfirmDeleteModal = ({
  visible,
  onClose,
  onConfirm,
  title = "Are you sure you want to delete this note?",
}: ConfirmDeleteModalProps) => {
  const { isDark } = useTheme();

  return (
    <Modal
      visible={visible}
      transparent
      animationType="slide"
      onRequestClose={onClose}
    >
      <TouchableOpacity
        style={styles.menuOverlay}
        activeOpacity={1}
        onPress={onClose}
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
                style={[styles.confirmTitle, isDark && { color: "#8E8E93" }]}
              >
                {title}
              </Text>
            </View>
            <TouchableOpacity
              style={[styles.menuItem, styles.confirmDeleteBtn]}
              onPress={onConfirm}
            >
              <Text style={styles.menuItemTextDanger}>Delete Note</Text>
            </TouchableOpacity>
          </View>

          <TouchableOpacity
            style={[styles.cancelBtn, isDark && { backgroundColor: "#1C1C1E" }]}
            onPress={onClose}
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
  );
};

const styles = StyleSheet.create({
  menuOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.4)",
    justifyContent: "flex-end",
    paddingBottom: Platform.OS === "ios" ? 40 : 20,
    paddingHorizontal: 20,
  },
  confirmContainer: {
    width: "100%",
  },
  menuContainer: {
    backgroundColor: "#FFFFFF",
    borderRadius: 20,
    overflow: "hidden",
    borderWidth: 1,
    borderColor: "rgba(0,0,0,0.05)",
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
  menuItem: {
    flexDirection: "row",
    alignItems: "center",
    padding: 20,
    backgroundColor: "transparent",
  },
  confirmDeleteBtn: {
    justifyContent: "center",
    paddingVertical: 18,
  },
  menuItemTextDanger: {
    color: "#FF3B30",
    fontSize: 17,
    fontFamily: "Inter-SemiBold",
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
