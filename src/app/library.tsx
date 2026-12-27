import { router } from "expo-router";
import { useState } from "react";
import { useLanguage } from "../context/language-context";

import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { usePlayback } from "../context/playback-context";

const tracks = Array.from({ length: 21 }, (_, index) => index + 1);

export default function LibraryScreen() {
  const [search, setSearch] = useState("");
  const { currentTrackIndex, isPlaying } = usePlayback();
  const { t } = useLanguage();
  const filteredTracks = tracks.filter((trackNumber) => {
    const trackTitle = `Manzuma Track ${trackNumber}`.toLowerCase();

    return (
      trackTitle.includes(search.trim().toLowerCase()) ||
      String(trackNumber).includes(search.trim())
    );
  });

  function openTrack(trackNumber: number) {
    router.push({
      pathname: "/player",
      params: { track: String(trackNumber - 1) },
    });
  }

  return (
    <View style={styles.container}>
      <Text style={styles.bismillah}>
        بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ
      </Text>

      <Text style={styles.title}>{t("library")}</Text>

      <Text style={styles.subtitle}>{t("explore")}</Text>

      <View style={styles.countBox}>
        <Text style={styles.countNumber}>21</Text>
        <Text style={styles.countLabel}>{t("availableRecordings")}</Text>
      </View>

      {/* Search Bar */}
      <TextInput
        style={styles.searchInput}
        placeholder={t("search")}
        placeholderTextColor="#a9b9af"
        value={search}
        onChangeText={setSearch}
        autoCapitalize="none"
      />

      <Text style={styles.resultText}>
        {filteredTracks.length} {t("recordingsFound")}
      </Text>

      {/* Track List */}
      <ScrollView style={styles.list} showsVerticalScrollIndicator={false}>
        {filteredTracks.length > 0 ? (
          filteredTracks.map((trackNumber) => {
            const isCurrentTrack =
              currentTrackIndex === trackNumber - 1 && isPlaying;

            return (
              <Pressable
                key={trackNumber}
                style={({ pressed }) => [
                  styles.trackItem,
                  isCurrentTrack && styles.nowPlayingTrack,
                  pressed && styles.trackPressed,
                ]}
                onPress={() => openTrack(trackNumber)}
              >
                <View style={styles.trackNumberBox}>
                  <Text style={styles.trackNumber}>
                    {trackNumber.toString().padStart(2, "0")}
                  </Text>
                </View>

                <View style={styles.trackDetails}>
                  <Text style={styles.trackTitle}>
                    {t("track")} {trackNumber}
                  </Text>

                  <Text
                    style={[
                      styles.trackSubtitle,
                      isCurrentTrack && styles.nowPlayingSubtitle,
                    ]}
                  >
                    {isCurrentTrack
                      ? `♫ ${t("nowPlaying")}`
                      : t("audioRecording")}
                  </Text>
                </View>

                <Text style={styles.playIcon}>▶</Text>
              </Pressable>
            );
          })
        ) : (
          <View style={styles.emptyBox}>
            <Text style={styles.emptyText}>{t("noRecordings")}</Text>
            <Text style={styles.emptySubtext}>{t("tryAgain")}</Text>
          </View>
        )}
      </ScrollView>

      <Text style={styles.footer}>
        {t("tagline")}
        </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#073b2a",
    paddingTop: 35,
    paddingHorizontal: 20,
  },
  bismillah: {
    color: "#d4af37",
    fontSize: 20,
    textAlign: "center",
    marginBottom: 15,
  },
  title: {
    color: "#ffffff",
    fontSize: 28,
    fontWeight: "bold",
    textAlign: "center",
  },
  subtitle: {
    color: "#d4af37",
    fontSize: 14,
    textAlign: "center",
    marginTop: 8,
  },
  countBox: {
    backgroundColor: "#0b5039",
    borderWidth: 1,
    borderColor: "#d4af37",
    borderRadius: 15,
    padding: 15,
    alignItems: "center",
    marginTop: 22,
    marginBottom: 15,
  },
  countNumber: {
    color: "#d4af37",
    fontSize: 30,
    fontWeight: "bold",
  },
  countLabel: {
    color: "#ffffff",
    fontSize: 13,
    marginTop: 3,
  },
  searchInput: {
    backgroundColor: "#0b5039",
    borderWidth: 1,
    borderColor: "#d4af37",
    borderRadius: 12,
    paddingHorizontal: 15,
    paddingVertical: 13,
    color: "#ffffff",
    fontSize: 14,
  },
  resultText: {
    color: "#d4af37",
    fontSize: 12,
    marginTop: 10,
    marginBottom: 10,
  },
  list: {
    flex: 1,
  },
  trackItem: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#0b5039",
    borderWidth: 1,
    borderColor: "#315e4b",
    borderRadius: 12,
    padding: 13,
    marginBottom: 10,
  },
  nowPlayingTrack: {
    borderColor: "#d4af37",
    borderWidth: 2,
    backgroundColor: "#145c42",
  },
  trackPressed: {
    opacity: 0.7,
    backgroundColor: "#145c42",
  },
  trackNumberBox: {
    width: 45,
    height: 45,
    borderRadius: 12,
    backgroundColor: "#d4af37",
    alignItems: "center",
    justifyContent: "center",
  },
  trackNumber: {
    color: "#073b2a",
    fontSize: 17,
    fontWeight: "bold",
  },
  trackDetails: {
    flex: 1,
    marginLeft: 13,
  },
  trackTitle: {
    color: "#ffffff",
    fontSize: 15,
    fontWeight: "bold",
  },
  trackSubtitle: {
    color: "#c5d5cb",
    fontSize: 12,
    marginTop: 4,
  },
  nowPlayingSubtitle: {
    color: "#d4af37",
    fontWeight: "bold",
  },
  playIcon: {
    color: "#d4af37",
    fontSize: 20,
    marginHorizontal: 8,
  },
  emptyBox: {
    alignItems: "center",
    padding: 25,
  },
  emptyText: {
    color: "#ffffff",
    fontSize: 16,
    fontWeight: "bold",
  },
  emptySubtext: {
    color: "#c5d5cb",
    fontSize: 13,
    marginTop: 8,
  },
  footer: {
    color: "#d4af37",
    fontSize: 12,
    textAlign: "center",
    paddingVertical: 12,
  },
});
