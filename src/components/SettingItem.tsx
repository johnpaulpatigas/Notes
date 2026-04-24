import { Check, ChevronRight, LucideIcon } from "lucide-react-native";
import React from "react";
import { StyleSheet, Switch, Text, TouchableOpacity, View } from "react-native";
import { useTheme } from "../context/ThemeContext";

interface SettingItemProps {
  icon: LucideIcon;
  title: string;
  value?: string;
  type?: "link" | "switch" | "check";
  onPress?: () => void;
  isActive?: boolean;
}

export const SettingItem = ({
  icon: Icon,
  title,
  value,
  type = "link",
  onPress,
  isActive,
}: SettingItemProps) => {
  const { isDark, toggleTheme } = useTheme();

  return (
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
};

const styles = StyleSheet.create({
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
});
