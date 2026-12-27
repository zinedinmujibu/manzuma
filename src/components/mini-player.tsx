import { useRouter } from "expo-router";
import { Pressable, StyleSheet, Text, View } from "react-native";

import { useLanguage } from "../context/language-context";
import { usePlayback } from "../context/playback-context";

export default function MiniPlayer() {
  const router = useRouter();

  const {
    currentTrackIndex,
    isPlaying,
    currentTime,
    duration,
    miniPlayerToggle,
  } = usePlayback();

  const { t } = useLanguage();

  if (currentTrackIndex === null) {
    return null;
  }

  const progress =
    duration > 0
      ? Math.max(0, Math.min((currentTime / duration) * 100, 100))
      : 0;

  return (
    <View style={styles.container}>
      <View style={styles.progressBackground}>
        <View style={[styles.progressFill, { width: `${progress}%` }]} />
      </View>

      <View style={styles.content}>
        <Pressable
          style={styles.trackInfo}
          onPress={() => router.push("/player")}
        >
          <View style={styles.musicIconContainer}>
            <Text style={styles.musicIcon}>♫</Text>
          </View>

          <View style={styles.textContainer}>
            <Text style={styles.trackTitle} numberOfLines={1}>
              {t("track")} {currentTrackIndex + 1}
            </Text>

            <Text style={styles.subtitle}>
              {isPlaying ? t("nowPlaying") : "Paused"}
            </Text>
          </View>
        </Pressable>

        <Pressable
          style={({ pressed }) => [
            styles.playButton,
            pressed && styles.buttonPressed,
          ]}
          onPress={() => miniPlayerToggle?.()}
          disabled={!miniPlayerToggle}
        >
          <Text style={styles.playText}>{isPlaying ? "Ⅱ" : "▶"}</Text>
        </Pressable>

        <Pressable
          style={styles.openButton}
          onPress={() => router.push("/player")}
        >
          <Text style={styles.openButtonText}>⌃</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#073b2a",
    borderTopWidth: 1,
    borderTopColor: "#d4af37",
    paddingTop: 3,
    paddingBottom: 10,
    paddingHorizontal: 16,
  },

  progressBackground: {
    height: 3,
    backgroundColor: "#315b4a",
    width: "100%",
    borderRadius: 5,
    overflow: "hidden",
  },

  progressFill: {
    height: "100%",
    backgroundColor: "#d4af37",
    borderRadius: 5,
  },

  content: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingTop: 9,
  },

  trackInfo: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    minWidth: 0,
  },

  musicIconContainer: {
    width: 42,
    height: 42,
    borderRadius: 12,
    backgroundColor: "#164c38",
    alignItems: "center",
    justifyContent: "center",
  },

  musicIcon: {
    color: "#d4af37",
    fontSize: 25,
  },

  textContainer: {
    flex: 1,
    minWidth: 0,
  },

  trackTitle: {
    color: "#ffffff",
    fontSize: 14,
    fontWeight: "bold",
  },

  subtitle: {
    color: "#d4af37",
    fontSize: 11,
    marginTop: 4,
  },

  playButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "#d4af37",
    alignItems: "center",
    justifyContent: "center",
    marginLeft: 10,
  },

  playText: {
    color: "#073b2a",
    fontSize: 17,
    fontWeight: "bold",
  },

  buttonPressed: {
    opacity: 0.7,
    transform: [{ scale: 0.95 }],
  },

  openButton: {
    width: 32,
    height: 40,
    alignItems: "center",
    justifyContent: "center",
    marginLeft: 5,
  },

  openButtonText: {
    color: "#d4af37",
    fontSize: 25,
    fontWeight: "bold",
  },
});
