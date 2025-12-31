import { Image, Modal, Pressable, StyleSheet, Text, View } from "react-native";

export default function InfoSheet({
  visible,
  onClose,
}: {
  visible: boolean;
  onClose: () => void;
}) {
  return (
    <Modal visible={visible} transparent animationType="fade">
      <View style={styles.overlay}>
        <Pressable onPress={onClose} style={styles.neonClose}>
          <Text style={styles.neonCloseText}>✕</Text>
        </Pressable>

        <View style={styles.cardWrapper}>
          <View style={styles.headerContainer}>
            <Image
              source={require("../../assets/images/Footprints.png")}
              style={styles.headernew}
            />

            <Text style={styles.headerTitle}>Steps to count fetal kicks</Text>
          </View>

          <View style={styles.contentCard}>
            <View style={styles.row}>
              <Text style={styles.text}>
                <Text style={styles.bold}>1.</Text> Choose a{" "}
                <Text style={styles.bold}>
                  time when you are least distracted
                </Text>{" "}
                or when you typically feel the{" "}
                <Text style={styles.bold}>fetus move</Text>.
              </Text>
            </View>

            <View style={[styles.row, styles.alt]}>
              <Text style={styles.text}>
                <Text style={styles.bold}>2.</Text>{" "}
                <Text style={styles.bold}>Get comfortable.</Text> Lie on your{" "}
                <Text style={styles.bold}>left side</Text> or sit with your{" "}
                <Text style={styles.bold}>feet propped up</Text>.
              </Text>
            </View>

            <View style={styles.row}>
              <Text style={styles.text}>
                <Text style={styles.bold}>3.</Text> Place your{" "}
                <Text style={styles.bold}>hands on your belly</Text>.
              </Text>
            </View>

            <View style={[styles.row, styles.alt]}>
              <Text style={styles.text}>
                <Text style={styles.bold}>4.</Text>{" "}
                <Text style={styles.bold}>Start a timer</Text> or watch the
                clock.
              </Text>
            </View>

            <View style={styles.row}>
              <Text style={styles.text}>
                <Text style={styles.bold}>5.</Text>{" "}
                <Text style={styles.bold}>Count each kick.</Text> Keep counting
                until you get to{" "}
                <Text style={styles.bold}>
                  10 kicks / flutters / swishes / rolls
                </Text>
                .
              </Text>
            </View>

            <View style={[styles.row, styles.alt]}>
              <Text style={styles.text}>
                <Text style={styles.bold}>6.</Text> Once you reach{" "}
                <Text style={styles.bold}>10 kicks</Text>, jot down how many{" "}
                <Text style={styles.bold}>minutes</Text> it took.
              </Text>
            </View>
          </View>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.45)",
    alignItems: "center",
    justifyContent: "center",
  },

  neonClose: {
    position: "absolute",
    top: "15%",
    right: "12%",
    width: 46,
    height: 46,
    borderRadius: 23,
    borderWidth: 1,
    borderColor: "#FFFFFF",
    backgroundColor: "rgba(255,255,255,0.20)",
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#FFFFFF",
    shadowOpacity: 0.9,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 0 },
    elevation: 10,
    zIndex: 20,
  },

  neonCloseText: {
    fontSize: 22,
    color: "#FFFFFF",
    fontWeight: "600",
  },

  cardWrapper: {
    width: "88%",
    padding: 6,
    borderRadius: 26,
    borderWidth: 1,
    borderColor: "#DADADA",
    backgroundColor: "rgba(255,255,255,0.4)",
  },

  headerContainer: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 14,
    paddingHorizontal: 18,
    borderRadius: 20,
    backgroundColor: "#FFFFFF",
    marginBottom: 10,
  },

  headerIcon: {
    fontSize: 20,
    marginRight: 8,
  },

  headerTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#000",
  },

  /* CONTENT CARD */
  contentCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 20,
    overflow: "hidden",
  },

  row: {
    paddingVertical: 18,
    paddingHorizontal: 16,
  },

  alt: {
    backgroundColor: "#F2F2F2",
  },

  text: {
    fontSize: 15,
    lineHeight: 22,
    color: "#1A1A1A",
  },
  headernew: {
    width: 24,
    height: 24,
    marginRight: 8,
    padding: 4,
    borderRadius: 6,
    backgroundColor: "#F2F2F2",
  },

  bold: {
    fontWeight: "700",
  },
});
