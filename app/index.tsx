import { useFocusEffect, useRouter } from "expo-router";
import { useCallback, useState } from "react";
import {
  FlatList,
  Image,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";
import ArticleCard from "./components/Article";
import { getSessions } from "./storage/sessions";
import { Session } from "./types/session";

export default function HomeScreen() {
  const router = useRouter();
  const [records, setRecords] = useState<Session[]>([]);
  const [totalKicks, setTotalKicks] = useState(0);

  useFocusEffect(
    useCallback(() => {
      loadSessions();
    }, [])
  );

  async function loadSessions() {
    const data = await getSessions();
    setRecords(data);

    const total = data.reduce((acc, session) => acc + session.duration, 0);
    setTotalKicks(total);
  }

  function formatDate(iso: string) {
    return new Date(iso).toDateString();
  }

  function formatMinutes(seconds: number) {
    return `${Math.floor(seconds / 60)}:${(seconds % 60)
      .toString()
      .padStart(2, "0")} min`;
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>DFM (Kick counter)</Text>

        <View style={styles.badge}>
          <Image
            source={require("../assets/Badge.png")}
            style={styles.headerIcon}
          />
          <Text style={styles.badgeCount}>{totalKicks}</Text>
        </View>
      </View>

      <View style={styles.divider} />

      <View style={styles.card}>
        <ArticleCard />
      </View>

      <Pressable
        style={styles.primaryButton}
        onPress={() => router.push("/record")}
      >
        <Text style={styles.primaryText}>Record fetal movement</Text>
      </Pressable>

      <Text style={styles.sectionTitle}>Past records</Text>

      <FlatList
        data={records}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ paddingBottom: 40 }}
        renderItem={({ item }) => (
          <View style={styles.recordCard}>
            <Text style={styles.recordDate}>{formatDate(item.date)}</Text>
            <Text style={styles.recordTime}>
              {formatMinutes(item.duration)}
            </Text>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#FFFFFF", paddingHorizontal: 20 },

  header: {
    marginTop: 80,
    marginBottom: 16,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
  },
  headerTitle: { fontSize: 18, fontWeight: "600" },
  badge: {
    flexDirection: "row",
    left: 80,
    alignItems: "center",
    backgroundColor: "#F2F2F2",
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 20,
  },
  badgeCount: { fontWeight: "600" },
  headerIcon: { width: 24, height: 24, marginRight: 8 },

  card: {
    height: 170,
    borderRadius: 16,
    overflow: "hidden",
    marginBottom: 24,
  },

  primaryButton: {
    borderWidth: 1,
    borderColor: "#000",
    borderRadius: 30,
    paddingVertical: 16,
    alignItems: "center",
    marginBottom: 28,
  },
  primaryText: { fontSize: 16, fontWeight: "600" },

  sectionTitle: { fontSize: 16, fontWeight: "600", marginBottom: 12 },

  recordCard: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 16,
    paddingHorizontal: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#E6E6E6",
    marginBottom: 12,
  },
  recordDate: { fontSize: 14 },
  recordTime: { fontSize: 14, fontWeight: "500" },

  divider: {
    borderBottomWidth: 1,
    borderColor: "#D6D6D6",
    borderStyle: "dashed",
    marginBottom: 16,
  },
});
