import { useRouter } from "expo-router";
import { useEffect, useState } from "react";
import {
  Alert,
  Image,
  ImageBackground,
  Modal,
  Pressable,
  StatusBar,
  StyleSheet,
  Text,
  View,
} from "react-native";
import InfoSheet from "./components/InfoSheet";
import { saveSession } from "./storage/sessions";

export default function RecordScreen() {
  const router = useRouter();

  const [seconds, setSeconds] = useState(0);
  const [running, setRunning] = useState(false);
  const [infoOpen, setInfoOpen] = useState(false);
  const [kicks, setKicks] = useState(0);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    let interval: any;
    if (running) {
      interval = setInterval(() => setSeconds((s) => s + 1), 1000);
    }
    return () => clearInterval(interval);
  }, [running]);

  useEffect(() => {
    if (kicks >= 10 && !saved) {
      setRunning(false);
      saveCurrentSession();
    }
  }, [kicks]);

  async function saveCurrentSession() {
    await saveSession({
      id: Date.now().toString(),
      duration: seconds,
      date: new Date().toISOString(),
    });
    setSaved(true);
    Alert.alert("Session saved!", "10 kicks completed.");
  }

  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;

  return (
    <ImageBackground
      source={require("../assets/images/background.png")}
      style={styles.container}
      resizeMode="cover"
    >
      <View style={styles.overlay}>
        <StatusBar barStyle="light-content" />

        <View style={styles.header}>
          <Pressable onPress={() => router.back()}>
            <Image
              source={require("../assets/images/Back.png")}
              style={styles.headerImage}
            />
          </Pressable>

          <Text style={styles.headerTitle}>Record DFM</Text>

          <Pressable onPress={() => setInfoOpen(true)}>
            <Image
              source={require("../assets/images/Info.png")}
              style={styles.headerImage}
            />
          </Pressable>
        </View>

        <View style={styles.dashedLine} />

        <View style={styles.body}>
          <View style={styles.bubble}>
            <Text style={styles.bubbleText}>
              Stop recording after{"\n"}10 kicks
            </Text>
            <View style={styles.bubbleArrow} />
          </View>

          <View style={styles.timerMiddle}>
            <View style={styles.timerInner}>
              <Text style={styles.timerText}>
                {mins}:{secs.toString().padStart(2, "0")}
              </Text>
              <Text style={{ marginTop: 8, fontSize: 16 }}>
                Kicks: {kicks} / 10
              </Text>
            </View>
          </View>

          <Pressable style={styles.play} onPress={() => setRunning(!running)}>
            <Image
              source={
                running
                  ? require("../assets/images/Stop.png")
                  : require("../assets/images/Play.png")
              }
              style={{ width: 40, height: 40 }}
            />
          </Pressable>

          <Pressable
            style={[styles.save, { marginTop: 20 }]}
            onPress={() => {
              if (kicks < 10) setKicks(kicks + 1);
            }}
          >
            <Text style={styles.saveText}>Add Kick</Text>
          </Pressable>

          <Pressable
            style={styles.save}
            onPress={() => {
              if (!saved && kicks > 0) saveCurrentSession();
              router.back();
            }}
          >
            <Text style={styles.saveText}>Save </Text>
          </Pressable>
          <Pressable>
            <Text style={styles.link}>
              What if I am not getting{"\n"}enough kicks?
            </Text>
          </Pressable>
        </View>

        {/* INFO SHEET */}
        <Modal visible={infoOpen} animationType="slide" transparent>
          <InfoSheet onClose={() => setInfoOpen(false)} visible={infoOpen} />
        </Modal>
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  overlay: { flex: 1, backgroundColor: "rgba(255,255,255,0.8)" },
  header: {
    backgroundColor: "#FFFFFF",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    paddingTop: 80,
    paddingBottom: 16,
  },
  headerTitle: { fontSize: 18, fontWeight: "700" },
  headerImage: { width: 28, height: 28, resizeMode: "contain" },
  dashedLine: {
    borderBottomWidth: 2,
    borderColor: "#D2D2D2",
    borderStyle: "dashed",
  },
  body: { flex: 1, alignItems: "center", paddingTop: 32 },
  bubble: {
    backgroundColor: "#FFFFFF",
    paddingHorizontal: 34,
    paddingVertical: 24,
    borderRadius: 18,
    alignItems: "center",
    marginTop: 20,
  },
  bubbleText: { fontSize: 24, fontWeight: "600", textAlign: "center" },
  bubbleArrow: {
    position: "absolute",
    bottom: -10,
    width: 0,
    height: 0,
    borderLeftWidth: 10,
    borderRightWidth: 10,
    borderTopWidth: 10,
    borderLeftColor: "transparent",
    borderRightColor: "transparent",
    borderTopColor: "#FFFFFF",
  },
  timerMiddle: {
    marginTop: 40,
    width: 220,
    height: 110,
    borderWidth: 4,
    borderColor: "rgba(255,255,255,0.6)",
    borderRadius: 65,
    backgroundColor: "rgba(255,255,255,0.25)",
    justifyContent: "center",
    alignItems: "center",
  },
  timerInner: {
    width: 190,
    height: 90,
    borderWidth: 4,
    borderColor: "rgba(255,255,255,0.6)",
    borderRadius: 40,
    backgroundColor: "#FFFFFF",
    justifyContent: "center",
    alignItems: "center",
  },
  timerText: { fontSize: 44, fontWeight: "700", color: "#E84C3D" },
  play: {
    marginTop: 40,
    backgroundColor: "#FFFFFF",
    width: 72,
    height: 72,
    borderRadius: 36,
    justifyContent: "center",
    alignItems: "center",
  },
  save: {
    marginTop: 32,
    width: "85%",
    backgroundColor: "#FFFFFF",
    borderColor: "black",
    borderWidth: 1,
    borderRadius: 28,
    paddingVertical: 16,
    alignItems: "center",
  },
  link: {
    marginTop: 20,
    textAlign: "center",
    textDecorationLine: "underline",
    fontSize: 16,
    fontWeight: "500",
  },
  saveText: { fontSize: 18, fontWeight: "600" },
});
