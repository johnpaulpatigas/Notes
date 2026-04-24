import { Archive, LayoutGrid, List, Moon, Trash2 } from "lucide-react-native";
import React, { useState } from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { SettingItem } from "../components/SettingItem";
import { useTheme } from "../context/ThemeContext";
import { ArchivedNotesScreen } from "./ArchivedNotesScreen";
import { TrashScreen } from "./TrashScreen";

export function SettingsScreen() {
  const { isDark, layout, setLayout } = useTheme();
  const [archiveVisible, setArchiveVisible] = useState(false);
  const [trashVisible, setTrashVisible] = useState(false);

  return (
    <SafeAreaView
      style={[styles.container, isDark && { backgroundColor: "#000000" }]}
    >
      <View style={styles.header}>
        <Text style={[styles.headerTitle, isDark && { color: "#FFFFFF" }]}>
          Settings
        </Text>
      </View>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Appearance</Text>
          <View
            style={[
              styles.sectionCard,
              isDark && { backgroundColor: "#1C1C1E", borderColor: "#3A3A3C" },
            ]}
          >
            <SettingItem icon={Moon} title="Dark Mode" type="switch" />
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Data & Storage</Text>
          <View
            style={[
              styles.sectionCard,
              isDark && { backgroundColor: "#1C1C1E", borderColor: "#3A3A3C" },
            ]}
          >
            <SettingItem
              icon={Archive}
              title="Archive"
              onPress={() => setArchiveVisible(true)}
            />
            <View
              style={[styles.divider, isDark && { backgroundColor: "#3A3A3C" }]}
            />
            <SettingItem
              icon={Trash2}
              title="Trash"
              onPress={() => setTrashVisible(true)}
            />
          </View>
        </View>

        <ArchivedNotesScreen
          visible={archiveVisible}
          onClose={() => setArchiveVisible(false)}
        />

        <TrashScreen
          visible={trashVisible}
          onClose={() => setTrashVisible(false)}
        />

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Layout</Text>
          <View
            style={[
              styles.sectionCard,
              isDark && { backgroundColor: "#1C1C1E", borderColor: "#3A3A3C" },
            ]}
          >
            <SettingItem
              icon={List}
              title="Flat List"
              type="check"
              isActive={layout === "list"}
              onPress={() => setLayout("list")}
            />
            <View
              style={[styles.divider, isDark && { backgroundColor: "#3A3A3C" }]}
            />
            <SettingItem
              icon={LayoutGrid}
              title="Masonry Grid"
              type="check"
              isActive={layout === "grid"}
              onPress={() => setLayout("grid")}
            />
          </View>
        </View>

        <View style={styles.footer}>
          <Text style={styles.versionText}>Notes App v1.0.0</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F8F9FA",
  },
  header: {
    paddingHorizontal: 20,
    paddingVertical: 15,
  },
  headerTitle: {
    fontSize: 32,
    fontFamily: "Inter-Bold",
    color: "#1A1A1A",
  },
  scrollContent: {
    paddingBottom: 40,
  },
  section: {
    marginTop: 25,
    paddingHorizontal: 20,
  },
  sectionTitle: {
    fontSize: 13,
    fontFamily: "Inter-SemiBold",
    color: "#8E8E93",
    marginBottom: 8,
    marginLeft: 4,
    textTransform: "uppercase",
    letterSpacing: 0.5,
  },
  sectionCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    overflow: "hidden",
    borderWidth: 1,
    borderColor: "rgba(0,0,0,0.03)",
  },
  divider: {
    height: StyleSheet.hairlineWidth,
    backgroundColor: "#E5E5EA",
    marginLeft: 60,
  },
  footer: {
    marginTop: 40,
    alignItems: "center",
  },
  versionText: {
    fontSize: 14,
    fontFamily: "Inter-Regular",
    color: "#C7C7CC",
  },
});
