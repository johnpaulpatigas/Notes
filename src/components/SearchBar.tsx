import { CircleX, Search } from "lucide-react-native";
import React from "react";
import {
  Platform,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { useTheme } from "../context/ThemeContext";

interface SearchBarProps {
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  placeholder?: string;
}

export const SearchBar = ({
  searchQuery,
  setSearchQuery,
  placeholder = "Search notes...",
}: SearchBarProps) => {
  const { isDark } = useTheme();

  return (
    <View style={styles.searchContainer}>
      <View
        style={[
          styles.searchBar,
          isDark && { backgroundColor: "#1C1C1E", borderColor: "#3A3A3C" },
        ]}
      >
        <Search
          size={18}
          color={isDark ? "#8E8E93" : "#6C757D"}
          style={styles.searchIcon}
        />
        <TextInput
          placeholder={placeholder}
          placeholderTextColor={isDark ? "#48484A" : "#adb5bd"}
          style={[styles.searchInput, isDark && { color: "#FFFFFF" }]}
          value={searchQuery}
          onChangeText={setSearchQuery}
        />
        {searchQuery ? (
          <TouchableOpacity onPress={() => setSearchQuery("")}>
            <CircleX
              size={18}
              color={isDark ? "#8E8E93" : "#6C757D"}
              style={styles.clearIcon}
            />
          </TouchableOpacity>
        ) : null}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  searchContainer: {
    marginTop: 15,
  },
  searchBar: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderWidth: 1,
    borderColor: "rgba(0,0,0,0.05)",
  },
  searchIcon: {
    marginRight: 8,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
    fontFamily: "Inter-Regular",
    color: "#1A1A1A",
    paddingVertical: Platform.OS === "ios" ? 4 : 0,
  },
  clearIcon: {
    marginLeft: 8,
  },
});
