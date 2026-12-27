import { useFocusEffect, useRouter } from "expo-router";
import { useCallback, useState } from "react";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";

import { useLanguage } from "../context/language-context";
import { getFavorites, removeFavorite } from "../utils/favorites";

export default function FavoritesScreen() {
  const router = useRouter();
  const { t } = useLanguage();

  const [favorites, setFavorites] = useState<number[]>([]);

  // Load favorites whenever this screen becomes active
  useFocusEffect(
    useCallback(() => {
      async function loadFavorites() {
        const savedFavorites = await getFavorites();
        setFavorites(savedFavorites);
      }

      loadFavorites();
    }, []),
  );

  // Remove a recording from favorites
  async function handleRemove(trackNumber: number) {
    await removeFavorite(trackNumber);

    const updatedFavorites = await getFavorites();
    setFavorites(updatedFavorites);
  }

  // Open the selected recording in Player
  function playTrack(trackNumber: number) {
    router.push({
      pathname: "/player",
      params: { track: String(trackNumber) },
    });
  }

  return (
    <View style={styles.container}>
      <Text style={styles.bismillah}>
        بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ
      </Text>

      <Text style={styles.title}>{t("favoritesTitle")}</Text>

      <Text style={styles.subtitle}>{t("favoritesSubtitle")}</Text>

      <Text style={styles.count}>
        {favorites.length} {t("favoriteRecordings")}
      </Text>

      {favorites.length === 0 ? (
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyIcon}>☆</Text>
          <Text style={styles.emptyTitle}>{t("noFavoritesTitle")}</Text>
          <Text style={styles.emptyText}>{t("noFavoritesText")}</Text>
        </View>
      ) : (
        <ScrollView
          style={styles.list}
          contentContainerStyle={styles.listContent}
        >
          {favorites
            .slice()
            .sort((a, b) => a - b)
            .map((trackNumber) => (
              <View key={trackNumber} style={styles.trackCard}>
                <View style={styles.trackInfo}>
                  <Text style={styles.trackIcon}>♫</Text>

                  <View>
                    <Text style={styles.trackTitle}>
                      {t("track")} {trackNumber + 1}
                    </Text>
                    <Text style={styles.trackSubtitle}>
                      {t("audioRecording")}
                    </Text>
                  </View>
                </View>

                <View style={styles.actions}>
                  <Pressable
                    style={styles.playButton}
                    onPress={() => playTrack(trackNumber)}
                  >
                    <Text style={styles.playText}>▶</Text>
                  </Pressable>

                  <Pressable
                    style={styles.removeButton}
                    onPress={() => handleRemove(trackNumber)}
                  >
                    <Text style={styles.removeText}>✕</Text>
                  </Pressable>
                </View>
              </View>
            ))}
        </ScrollView>
      )}

      <Text style={styles.footer}>{t("tagline")}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#073b2a",
    padding: 20,
    paddingTop: 45,
  },

  bismillah: {
    color: "#d4af37",
    fontSize: 22,
    textAlign: "center",
    marginBottom: 20,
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

  count: {
    color: "#ffffff",
    fontSize: 14,
    textAlign: "center",
    marginTop: 25,
    marginBottom: 15,
  },

  list: {
    flex: 1,
  },

  listContent: {
    paddingBottom: 20,
  },

  trackCard: {
    backgroundColor: "#0b5039",
    borderWidth: 1,
    borderColor: "#426b5b",
    borderRadius: 15,
    padding: 15,
    marginBottom: 12,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },

  trackInfo: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },

  trackIcon: {
    color: "#d4af37",
    fontSize: 28,
  },

  trackTitle: {
    color: "#ffffff",
    fontSize: 16,
    fontWeight: "bold",
  },

  trackSubtitle: {
    color: "#c5d6ce",
    fontSize: 12,
    marginTop: 4,
  },

  actions: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },

  playButton: {
    width: 38,
    height: 38,
    borderRadius: 20,
    backgroundColor: "#d4af37",
    alignItems: "center",
    justifyContent: "center",
  },

  playText: {
    color: "#073b2a",
    fontSize: 16,
  },

  removeButton: {
    width: 35,
    height: 35,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: "#d4af37",
    alignItems: "center",
    justifyContent: "center",
  },

  removeText: {
    color: "#d4af37",
    fontSize: 16,
  },

  emptyContainer: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 25,
  },

  emptyIcon: {
    color: "#d4af37",
    fontSize: 65,
  },

  emptyTitle: {
    color: "#ffffff",
    fontSize: 21,
    fontWeight: "bold",
    marginTop: 15,
  },

  emptyText: {
    color: "#c5d6ce",
    textAlign: "center",
    marginTop: 10,
    lineHeight: 22,
  },

  footer: {
    color: "#d4af37",
    textAlign: "center",
    fontSize: 13,
    marginTop: 15,
    marginBottom: 10,
  },
});
