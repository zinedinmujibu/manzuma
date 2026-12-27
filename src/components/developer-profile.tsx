import { Image } from "expo-image";
import type { ReactNode } from "react";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";

import { useLanguage } from "../context/language-context";

/**
 * Developer information supplied by the application owner.
 * The text is kept verbatim and intentionally not translated so the
 * owner-provided wording is preserved exactly.
 */
const DEVELOPER = {
  name: "Zinedin Mujibu Faris",
  title: "Software Developer & IT Student",
  fields: [
    "Full-Stack Developer",
    "Mobile Application Developer",
    "Telegram Bot Developer",
  ],
  education: ["Information Technology Student", "Haramaya University"],
  biography:
    "Zinedin Mujibu Faris is a technology enthusiast and Information Technology student at Haramaya University. He is passionate about software development and building digital solutions.\n\nHis areas of development include full-stack web development, mobile application development, and Telegram bot development.",
  aboutManzuma:
    "Manzuma (Haji Aba Jihad) is an application developed by Zinedin Mujibu Faris to bring its collection of Manzuma recordings together in one accessible place.",
  message:
    "Thank you for using Manzuma. Your support and appreciation encourage the continued development and improvement of this application.",
} as const;

// Bundled locally so the profile works completely offline.
const developerPhoto = require("@/assets/images/developer/zidu.jpg");

type DeveloperProfileProps = {
  onBack: () => void;
};

export default function DeveloperProfile({ onBack }: DeveloperProfileProps) {
  const { t } = useLanguage();

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Pressable
          onPress={onBack}
          hitSlop={12}
          accessibilityRole="button"
          accessibilityLabel="Back"
          style={({ pressed }) => [styles.backButton, pressed && styles.pressed]}
        >
          <Text style={styles.backIcon}>‹</Text>
        </Pressable>

        <Text style={styles.headerTitle}>{t("aboutDeveloper")}</Text>

        {/* Spacer keeps the title centered against the back button. */}
        <View style={styles.backButton} />
      </View>

      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.portraitWrap}>
          <Image
            source={developerPhoto}
            style={styles.portrait}
            contentFit="cover"
            transition={200}
          />
        </View>

        <Text style={styles.name}>{DEVELOPER.name}</Text>
        <Text style={styles.profession}>{DEVELOPER.title}</Text>

        <View style={styles.divider} />

        <Section icon="📖" title={t("biography")}>
          <Text style={styles.paragraph}>{DEVELOPER.biography}</Text>
        </Section>

        <Section icon="💻" title={t("developmentFields")}>
          <View style={styles.bulletList}>
            {DEVELOPER.fields.map((field) => (
              <Bullet key={field} text={field} />
            ))}
          </View>
        </Section>

        <Section icon="🎓" title={t("education")}>
          <View style={styles.bulletList}>
            {DEVELOPER.education.map((item) => (
              <Bullet key={item} text={item} />
            ))}
          </View>
        </Section>

        <Section icon="♫" title={t("aboutManzuma")}>
          <Text style={styles.paragraph}>{DEVELOPER.aboutManzuma}</Text>
        </Section>

        <Section icon="💬" title={t("developerMessage")}>
          <Text style={styles.quote}>{DEVELOPER.message}</Text>
        </Section>

        <Text style={styles.footer}>{t("tagline")}</Text>
      </ScrollView>
    </View>
  );
}

function Section({
  icon,
  title,
  children,
}: {
  icon: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <View style={styles.section}>
      <View style={styles.sectionHeader}>
        <View style={styles.sectionIconBox}>
          <Text style={styles.sectionIcon}>{icon}</Text>
        </View>
        <Text style={styles.sectionTitle}>{title}</Text>
      </View>

      <View style={styles.sectionBody}>{children}</View>
    </View>
  );
}

function Bullet({ text }: { text: string }) {
  return (
    <View style={styles.bulletRow}>
      <Text style={styles.bullet}>◆</Text>
      <Text style={styles.bulletText}>{text}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#073b2a",
  },

  header: {
    flexDirection: "row",
    alignItems: "center",
    paddingTop: 50,
    paddingHorizontal: 16,
    paddingBottom: 10,
  },

  backButton: {
    width: 40,
    height: 40,
    alignItems: "center",
    justifyContent: "center",
  },

  backIcon: {
    color: "#d4af37",
    fontSize: 38,
    fontWeight: "bold",
    lineHeight: 40,
  },

  pressed: {
    opacity: 0.6,
  },

  headerTitle: {
    flex: 1,
    color: "#ffffff",
    fontSize: 20,
    fontWeight: "bold",
    textAlign: "center",
  },

  content: {
    paddingHorizontal: 24,
    paddingBottom: 40,
  },

  portraitWrap: {
    alignSelf: "center",
    marginTop: 10,
    width: 150,
    height: 150,
    borderRadius: 75,
    borderWidth: 3,
    borderColor: "#d4af37",
    backgroundColor: "#0b5039",
    overflow: "hidden",
  },

  portrait: {
    width: "100%",
    height: "100%",
  },

  name: {
    color: "#ffffff",
    fontSize: 24,
    fontWeight: "bold",
    textAlign: "center",
    marginTop: 18,
  },

  profession: {
    color: "#d4af37",
    fontSize: 15,
    textAlign: "center",
    marginTop: 6,
  },

  divider: {
    alignSelf: "center",
    width: 65,
    height: 2,
    backgroundColor: "#d4af37",
    marginTop: 18,
    marginBottom: 8,
  },

  section: {
    marginTop: 18,
  },

  sectionHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    marginBottom: 10,
  },

  sectionIconBox: {
    width: 34,
    height: 34,
    borderRadius: 10,
    backgroundColor: "#0b5039",
    borderWidth: 1,
    borderColor: "#315e4b",
    alignItems: "center",
    justifyContent: "center",
  },

  sectionIcon: {
    fontSize: 17,
  },

  sectionTitle: {
    color: "#d4af37",
    fontSize: 17,
    fontWeight: "bold",
    flexShrink: 1,
  },

  sectionBody: {
    backgroundColor: "#0b5039",
    borderWidth: 1,
    borderColor: "#315e4b",
    borderRadius: 14,
    padding: 16,
  },

  paragraph: {
    color: "#e8f1ec",
    fontSize: 15,
    lineHeight: 23,
  },

  quote: {
    color: "#f2ead3",
    fontSize: 15,
    lineHeight: 23,
    fontStyle: "italic",
  },

  bulletList: {
    gap: 10,
  },

  bulletRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 10,
  },

  bullet: {
    color: "#d4af37",
    fontSize: 13,
    lineHeight: 22,
  },

  bulletText: {
    flex: 1,
    color: "#e8f1ec",
    fontSize: 15,
    lineHeight: 22,
  },

  footer: {
    color: "#d4af37",
    textAlign: "center",
    marginTop: 34,
    fontSize: 12,
  },
});
