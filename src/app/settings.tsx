import { useState } from "react";
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";

import DeveloperProfile from "../components/developer-profile";
import { useLanguage } from "../context/language-context";

export default function SettingsScreen() {
  const { language, setLanguage, t } = useLanguage();
  const [showDeveloper, setShowDeveloper] = useState(false);

  if (showDeveloper) {
    return <DeveloperProfile onBack={() => setShowDeveloper(false)} />;
  }

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.contentContainer}
      showsVerticalScrollIndicator={false}
    >
      <Text style={styles.bismillah}>
        بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ
      </Text>

      <Text style={styles.title}>{t("settings")}</Text>

      <Text style={styles.subtitle}>{t("chooseLanguage")}</Text>

      <View style={styles.languageList}>
        <Text
          style={[
            styles.languageOption,
            language === "en" && styles.selectedLanguage,
          ]}
          onPress={() => setLanguage("en")}
        >
          🇬🇧 English {language === "en" ? "✓" : ""}
        </Text>

        <Text
          style={[
            styles.languageOption,
            language === "om" && styles.selectedLanguage,
          ]}
          onPress={() => setLanguage("om")}
        >
          Afaan Oromo {language === "om" ? "✓" : ""}
        </Text>

        <Text
          style={[
            styles.languageOption,
            language === "am" && styles.selectedLanguage,
          ]}
          onPress={() => setLanguage("am")}
        >
          አማርኛ {language === "am" ? "✓" : ""}
        </Text>
      </View>

      <Pressable
        accessibilityRole="button"
        style={({ pressed }) => [
          styles.developerEntry,
          pressed && styles.developerEntryPressed,
        ]}
        onPress={() => setShowDeveloper(true)}
      >
        <View style={styles.developerAvatar}>
          <Text style={styles.developerAvatarText}>👤</Text>
        </View>

        <View style={styles.developerTexts}>
          <Text style={styles.developerTitle}>{t("aboutDeveloper")}</Text>
          <Text style={styles.developerSubtitle}>Zinedin Mujibu Faris</Text>
        </View>

        <Text style={styles.developerChevron}>›</Text>
      </Pressable>

      <Text style={styles.footer}>{t("tagline")}</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#073b2a",
  },
  contentContainer: {
    padding: 25,
    paddingTop: 50,
    paddingBottom: 30,
  },
  bismillah: {
    color: "#d4af37",
    fontSize: 20,
    textAlign: "center",
    marginBottom: 25,
  },
  title: {
    color: "#ffffff",
    fontSize: 28,
    fontWeight: "bold",
    textAlign: "center",
  },
  subtitle: {
    color: "#d4af37",
    fontSize: 16,
    textAlign: "center",
    marginTop: 15,
    marginBottom: 25,
  },
  languageList: {
    gap: 15,
  },
  languageOption: {
    backgroundColor: "#0b5039",
    color: "#ffffff",
    borderWidth: 1,
    borderColor: "#315e4b",
    borderRadius: 12,
    padding: 18,
    fontSize: 17,
    overflow: "hidden",
  },
  selectedLanguage: {
    borderColor: "#d4af37",
    borderWidth: 2,
    color: "#d4af37",
    fontWeight: "bold",
  },
  developerEntry: {
    flexDirection: "row",
    alignItems: "center",
    gap: 14,
    marginTop: 30,
    backgroundColor: "#0b5039",
    borderWidth: 1,
    borderColor: "#315e4b",
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 14,
  },
  developerEntryPressed: {
    opacity: 0.75,
  },
  developerAvatar: {
    width: 42,
    height: 42,
    borderRadius: 21,
    borderWidth: 1,
    borderColor: "#d4af37",
    backgroundColor: "#164c38",
    alignItems: "center",
    justifyContent: "center",
  },
  developerAvatarText: {
    fontSize: 20,
  },
  developerTexts: {
    flex: 1,
  },
  developerTitle: {
    color: "#ffffff",
    fontSize: 17,
    fontWeight: "bold",
  },
  developerSubtitle: {
    color: "#d4af37",
    fontSize: 13,
    marginTop: 4,
  },
  developerChevron: {
    color: "#d4af37",
    fontSize: 26,
    fontWeight: "bold",
  },
  footer: {
    color: "#d4af37",
    textAlign: "center",
    marginTop: 35,
    fontSize: 12,
  },
});
