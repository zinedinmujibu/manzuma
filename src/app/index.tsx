import {
  ImageBackground,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useLanguage } from "../context/language-context";

export default function HomeScreen() {
  const { t } = useLanguage();
  return (
    <ImageBackground
      source={require("../../assets/images/haji-aba-jihad.png")}
      style={styles.background}
      resizeMode="cover"
    >
      <View style={styles.overlay}>
        <SafeAreaView style={styles.safeArea}>
          <ScrollView
            contentContainerStyle={styles.content}
            showsVerticalScrollIndicator={false}
          >
            {/* App Header */}
            <View style={styles.header}>
              <Text style={styles.logo}>☪</Text>
              <Text style={styles.headerTitle}>HAJI ABA JIHAD</Text>
              <Text style={styles.headerSubtitle}>MANZUMA</Text>
            </View>

            {/* Welcome Section */}
            <View style={styles.hero}>
              <Text style={styles.welcome}>
                بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ
              </Text>

              <View style={styles.line} />

              <Text style={styles.title}>Haji Aba Jihad</Text>

              <Text style={styles.titleGold}>Manzuma</Text>

              <Text style={styles.description}>{t("tagline")}</Text>
            </View>

            {/* Library Information */}
            <View style={styles.libraryCard}>
              <Text style={styles.cardIcon}>♫</Text>
              <Text style={styles.cardTitle}>{t("collectionTitle")}</Text>
              <Text style={styles.cardDescription}>
                {t("collectionDescription")}
              </Text>
              <Text style={styles.offline}>◉ {t("availableOffline")}</Text>
            </View>

            {/* Bottom Section */}
            <View style={styles.footer}>
              <Text style={styles.footerText}>{t("listenRememberReflect")}</Text>
              <Text style={styles.copyright}>{t("madeWithLove")}</Text>
            </View>
          </ScrollView>
        </SafeAreaView>
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  background: {
    flex: 1,
    backgroundColor: "#063B2B",
  },

  overlay: {
    flex: 1,
    backgroundColor: "rgba(2, 28, 20, 0.72)",
  },

  safeArea: {
    flex: 1,
  },

  content: {
    flexGrow: 1,
    paddingHorizontal: 24,
    paddingVertical: 20,
    justifyContent: "space-between",
  },

  header: {
    alignItems: "center",
    marginTop: 10,
  },

  logo: {
    fontSize: 38,
    color: "#E9C46A",
  },

  headerTitle: {
    color: "#FFFFFF",
    fontSize: 18,
    fontWeight: "bold",
    letterSpacing: 3,
    marginTop: 5,
  },

  headerSubtitle: {
    color: "#E9C46A",
    fontSize: 13,
    letterSpacing: 5,
    marginTop: 4,
  },

  hero: {
    alignItems: "center",
    marginVertical: 45,
  },

  welcome: {
    color: "#F5D98A",
    fontSize: 20,
    textAlign: "center",
    marginBottom: 18,
  },

  line: {
    width: 65,
    height: 2,
    backgroundColor: "#D9AE50",
    marginBottom: 25,
  },

  title: {
    color: "#FFFFFF",
    fontSize: 32,
    fontWeight: "bold",
    textAlign: "center",
  },

  titleGold: {
    color: "#E9C46A",
    fontSize: 36,
    fontWeight: "bold",
    textAlign: "center",
    marginTop: 5,
  },

  description: {
    color: "#F1E8D2",
    fontSize: 15,
    marginTop: 15,
    textAlign: "center",
  },

  libraryCard: {
    backgroundColor: "rgba(4, 65, 45, 0.88)",
    borderColor: "#C99B3B",
    borderWidth: 1,
    borderRadius: 20,
    padding: 24,
    alignItems: "center",
  },

  cardIcon: {
    color: "#E9C46A",
    fontSize: 35,
    marginBottom: 10,
  },

  cardTitle: {
    color: "#FFFFFF",
    fontSize: 18,
    fontWeight: "bold",
    textAlign: "center",
  },

  cardDescription: {
    color: "#E5E5D8",
    fontSize: 14,
    textAlign: "center",
    lineHeight: 22,
    marginTop: 10,
  },

  offline: {
    color: "#E9C46A",
    fontSize: 14,
    fontWeight: "bold",
    marginTop: 18,
  },

  footer: {
    alignItems: "center",
    marginTop: 35,
  },

  footerText: {
    color: "#E9C46A",
    fontSize: 14,
    fontWeight: "bold",
    letterSpacing: 1,
  },

  copyright: {
    color: "#D1D5CE",
    fontSize: 11,
    marginTop: 10,
  },
});
