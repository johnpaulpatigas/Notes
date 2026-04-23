import { ChevronRight, Moon } from "lucide-react-native";
import React from "react";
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

export function SettingsScreen() {
  const { isDark, toggleTheme } = useTheme();

  const SettingItem = ({ icon: Icon, title, value, type = "link" }: any) => (
    <TouchableOpacity
      style={[styles.item, isDark && { borderBottomColor: "#3A3A3C" }]}
      activeOpacity={0.7}
    >
      <View style={styles.itemLeft}>
        <View
          style={[
            styles.iconContainer,
            { backgroundColor: isDark ? "#3A3A3C" : "#F2F2F7" },
          ]}
        >
          <Icon size={20} color={isDark ? "#FFFFFF" : "#1A1A1A"} />
        </View>
        <Text style={[styles.itemTitle, isDark && { color: "#FFFFFF" }]}>
          {title}
        </Text>
      </View>
      {type === "switch" ? (
        <Switch
          value={isDark}
          onValueChange={toggleTheme}
          trackColor={{ false: "#D1D1D6", true: "#8E8E93" }}
          thumbColor="#FFFFFF"
          ios_backgroundColor="#D1D1D6"
        />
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
