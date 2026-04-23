import { SQLiteProvider } from "expo-sqlite";
import { Suspense } from "react";
import { ActivityIndicator, View } from "react-native";
import { dbName, migrateDbIfNeeded } from "../db/database";
import { NotesScreen } from "../screens/NotesScreen";

export default function Index() {
  return (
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
  );
}
