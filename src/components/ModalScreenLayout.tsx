import { ArrowLeft } from "lucide-react-native";
import React from "react";
import { Modal, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useTheme } from "../context/ThemeContext";

interface ModalScreenLayoutProps {
  visible: boolean;
  onClose: () => void;
  title: string;
  rightHeaderAction?: React.ReactNode;
  children: React.ReactNode;
}

export const ModalScreenLayout = ({
  visible,
  onClose,
  title,
  rightHeaderAction,
  children,
}: ModalScreenLayoutProps) => {
  const { isDark } = useTheme();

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
            {title}
          </Text>
          <View style={styles.rightActionContainer}>
            {rightHeaderAction || <View style={{ width: 24 }} />}
          </View>
        </View>

        {children}
      </SafeAreaView>
    </Modal>
  );
};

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
  rightActionContainer: {
    minWidth: 40,
    alignItems: "flex-end",
  },
});
