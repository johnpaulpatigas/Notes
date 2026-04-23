import { SQLiteProvider } from "expo-sqlite";
import { Suspense } from "react";
import { ActivityIndicator, View } from "react-native";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { dbName, migrateDbIfNeeded } from "../db/database";
import { NotesScreen } from "../screens/NotesScreen";

export default function Index() {
  return (
    <SafeAreaProvider>
      <View style={{ flex: 1, backgroundColor: "#fff" }}>
        <Suspense fallback={<ActivityIndicator size="large" />}>
          <SQLiteProvider
            databaseName={dbName}
            onInit={migrateDbIfNeeded}
            useSuspense
          >
            <NotesScreen />
          </SQLiteProvider>
        </Suspense>
      </View>
    </SafeAreaProvider>
  );
}
