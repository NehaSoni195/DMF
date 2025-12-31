import { LinearGradient } from "expo-linear-gradient";
import { Image, ImageBackground, StyleSheet, Text, View } from "react-native";

export default function ArticleCard() {
  return (
    <View style={styles.wrapper}>
      <ImageBackground
        source={require("../../assets/images/Image.jpg")}
        style={styles.image}
        imageStyle={styles.imageRadius}
      >
        <LinearGradient
          colors={["rgba(0,0,0,0.55)", "rgba(0,0,0,0.25)", "rgba(0,0,0,0.05)"]}
          start={{ x: 0, y: 1 }}
          end={{ x: 0, y: 0 }}
          style={StyleSheet.absoluteFillObject}
        />

        <View style={styles.content}>
          <View style={styles.topRow}>
            <Image
              source={require("../../assets/Frame.png")}
              style={styles.headerIcon}
            />

            <View style={styles.saveChip}>
              <Image
                source={require("../../assets/BookmarkSimple.png")}
                style={styles.save}
              />
              <Text> Save</Text>
            </View>
          </View>

          <Text style={styles.title}>DFM (fetal movement)</Text>
        </View>
      </ImageBackground>
    </View>
  );
}
const styles = StyleSheet.create({
  wrapper: {
    height: 170,
    borderRadius: 20,
    overflow: "hidden",
    marginBottom: 24,

    shadowColor: "#000",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.25,
    shadowRadius: 12,
    elevation: 6,
  },

  image: {
    flex: 1,
  },

  imageRadius: {
    borderRadius: 20,
  },

  content: {
    flex: 1,
    justifyContent: "space-between",
    padding: 16,
  },

  topRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  headerIcon: {
    width: 140,
    height: 28,
    resizeMode: "contain",
  },

  save: {
    width: 24,
    height: 24,
  },

  saveChip: {
    backgroundColor: "#FFFFFF",
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
  },

  title: {
    color: "#FFFFFF",
    fontSize: 20,
    fontWeight: "600",
  },
});
