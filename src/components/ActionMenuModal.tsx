import { LucideIcon } from "lucide-react-native";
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

export interface MenuItem {
  label: string;
  icon: LucideIcon;
  onPress: () => void;
  isDanger?: boolean;
}

interface ActionMenuModalProps {
  visible: boolean;
  onClose: () => void;
  menuItems: MenuItem[];
}

export const ActionMenuModal = ({
  visible,
  onClose,
  menuItems,
}: ActionMenuModalProps) => {
  const { isDark } = useTheme();

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onClose}
    >
      <TouchableOpacity
        style={styles.menuOverlay}
        activeOpacity={1}
        onPress={onClose}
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
          {menuItems.map((item, index) => (
            <TouchableOpacity
              key={index}
              style={[
                styles.menuItem,
                index < menuItems.length - 1 && styles.menuItemBorder,
                isDark && { borderBottomColor: "#3A3A3C" },
              ]}
              onPress={() => {
                onClose();
                item.onPress();
              }}
            >
              <item.icon
                color={
                  item.isDanger ? "#FF3B30" : isDark ? "#FFFFFF" : "#1A1A1A"
                }
                size={20}
              />
              <Text
                style={[
                  styles.menuItemText,
                  isDark && { color: "#FFFFFF" },
                  item.isDanger && styles.menuItemTextDanger,
                ]}
              >
                {item.label}
              </Text>
            </TouchableOpacity>
          ))}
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
    fontFamily: "Inter-SemiBold",
  },
});
