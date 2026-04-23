import {
  Archive,
  Check,
  ChevronRight,
  LayoutGrid,
  List,
  Moon,
} from "lucide-react-native";
import React, { useState } from "react";
import {
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useTheme } from "../context/ThemeContext";
import { ArchivedNotesScreen } from "./ArchivedNotesScreen";

export function SettingsScreen() {
  const { isDark, toggleTheme, layout, setLayout } = useTheme();
  const [archiveVisible, setArchiveVisible] = useState(false);

  const SettingItem = ({
    icon: Icon,
    title,
    value,
    type = "link",
    onPress,
    isActive,
  }: any) => (
    <TouchableOpacity
      style={[styles.item, isDark && { borderBottomColor: "#3A3A3C" }]}
      activeOpacity={0.7}
      onPress={onPress}
      disabled={type === "switch"}
    >
      <View style={styles.itemLeft}>
        <View
          style={[
            styles.iconContainer,
            { backgroundColor: isDark ? "#3A3A3C" : "#F2F2F7" },
            isActive && { backgroundColor: isDark ? "#FFFFFF" : "#1A1A1A" },
          ]}
        >
          <Icon
            size={20}
            color={
              isActive
                ? isDark
                  ? "#000000"
                  : "#FFFFFF"
                : isDark
                  ? "#FFFFFF"
                  : "#1A1A1A"
            }
          />
        </View>
        <Text
          style={[
            styles.itemTitle,
            isDark && { color: "#FFFFFF" },
            isActive && { fontFamily: "Inter-SemiBold" },
          ]}
        >
          {title}
        </Text>
      </View>
      {type === "switch" ? (
        <Switch
          value={isDark}
          onValueChange={toggleTheme}
          trackColor={{
            false: "#D1D1D6",
            true: isDark ? "#FFFFFF" : "#1A1A1A",
          }}
          thumbColor={isDark ? "#E5E5EA" : "#FFFFFF"}
          ios_backgroundColor="#D1D1D6"
        />
      ) : type === "check" ? (
        <View style={styles.itemRight}>
          {isActive && (
            <Check
              size={20}
              color={isDark ? "#FFFFFF" : "#1A1A1A"}
              strokeWidth={3}
            />
          )}
        </View>
      ) : (
        <View style={styles.itemRight}>
          {value && (
            <Text style={[styles.itemValue, isDark && { color: "#8E8E93" }]}>
              {value}
            </Text>
          )}
          <ChevronRight size={18} color="#C7C7CC" />
        </View>
      )}
    </TouchableOpacity>
  );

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
              title="Archived Notes"
              onPress={() => setArchiveVisible(true)}
            />
          </View>
        </View>

        <ArchivedNotesScreen
          visible={archiveVisible}
          onClose={() => setArchiveVisible(false)}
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
  item: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    padding: 16,
  },
  itemLeft: {
    flexDirection: "row",
    alignItems: "center",
  },
  iconContainer: {
    width: 32,
    height: 32,
    borderRadius: 8,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },
  itemTitle: {
    fontSize: 16,
    fontFamily: "Inter-Medium",
    color: "#1A1A1A",
  },
  itemRight: {
    flexDirection: "row",
    alignItems: "center",
  },
  itemValue: {
    fontSize: 16,
    fontFamily: "Inter-Regular",
    color: "#8E8E93",
    marginRight: 8,
  },
  activeDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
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
