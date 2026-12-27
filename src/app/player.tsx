import { createAudioPlayer, setAudioModeAsync } from "expo-audio";
import { useLocalSearchParams } from "expo-router";
import { useEffect, useRef, useState } from "react";
import type { ViewInstance } from "react-native";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { useLanguage } from "../context/language-context";
import { usePlayback } from "../context/playback-context";
import { addFavorite, getFavorites, removeFavorite } from "../utils/favorites";

const tracks = [
  require("../../assets/audio/tracks/Track 1.mp3"),
  require("../../assets/audio/tracks/Track 2.mp3"),
  require("../../assets/audio/tracks/Track 3.mp3"),
  require("../../assets/audio/tracks/Track 4.mp3"),
  require("../../assets/audio/tracks/Track 5.mp3"),
  require("../../assets/audio/tracks/Track 6.mp3"),
  require("../../assets/audio/tracks/Track 7.mp3"),
  require("../../assets/audio/tracks/Track 8.mp3"),
  require("../../assets/audio/tracks/Track 9.mp3"),
  require("../../assets/audio/tracks/Track 10.mp3"),
  require("../../assets/audio/tracks/Track 11.mp3"),
  require("../../assets/audio/tracks/Track 12.mp3"),
  require("../../assets/audio/tracks/Track 13.mp3"),
  require("../../assets/audio/tracks/Track 14.mp3"),
  require("../../assets/audio/tracks/Track 15.mp3"),
  require("../../assets/audio/tracks/Track 16.mp3"),
  require("../../assets/audio/tracks/Track 17.mp3"),
  require("../../assets/audio/tracks/Track 18.mp3"),
  require("../../assets/audio/tracks/Track 19.mp3"),
  require("../../assets/audio/tracks/Track 20.mp3"),
  require("../../assets/audio/tracks/Track 21.mp3"),
];

function formatTime(seconds: number) {
  if (!Number.isFinite(seconds)) return "0:00";

  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = Math.floor(seconds % 60);

  return `${minutes}:${remainingSeconds.toString().padStart(2, "0")}`;
}

export default function PlayerScreen() {
  const { setPlayback, setMiniPlayerToggle } = usePlayback();
  const { t } = useLanguage();
  const params = useLocalSearchParams<{ track?: string | string[] }>();

  const trackParam = Array.isArray(params.track)
    ? params.track[0]
    : params.track;

  const parsedTrack = Number.parseInt(trackParam ?? "0", 10);

  const requestedTrack =
    Number.isInteger(parsedTrack) &&
    parsedTrack >= 0 &&
    parsedTrack < tracks.length
      ? parsedTrack
      : 0;

  const playerRef = useRef<any>(null);
  const togglePlaybackRef = useRef<() => void>(() => {});
  const progressBarRef = useRef<ViewInstance>(null);

  const trackIndexRef = useRef(requestedTrack);
  const loadedTrackIndexRef = useRef(requestedTrack);
  const lastFinishedTrackRef = useRef(-1);

  const [trackIndex, setTrackIndex] = useState(requestedTrack);
  const [playing, setPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [audioReady, setAudioReady] = useState(false);

  const [progressWidth, setProgressWidth] = useState(0);
  const [progressBarX, setProgressBarX] = useState(0);

  const [isFavorite, setIsFavorite] = useState(false);
  // Configure audio for background playback
  useEffect(() => {
    async function configureAudio() {
      try {
        await setAudioModeAsync({
          playsInSilentMode: true,
          shouldPlayInBackground: true,
          interruptionMode: "doNotMix",
        });

        console.log("Background audio configured successfully");
      } catch (error) {
        console.error("Audio configuration error:", error);
      }
    }

    configureAudio();
  }, []);

  // Create audio player
  useEffect(() => {
    const player = createAudioPlayer(tracks[requestedTrack], {
      updateInterval: 500,
    });

    playerRef.current = player;

    const subscription = player.addListener(
      "playbackStatusUpdate",
      (status) => {
        setAudioReady(status.isLoaded);
        setPlaying(status.playing);
        setCurrentTime(status.currentTime);
        setDuration(status.duration);
        setPlayback(
          trackIndexRef.current,
          status.playing,
          status.currentTime,
          status.duration,
        );

        // Automatically play the next track
        if (
          status.didJustFinish &&
          lastFinishedTrackRef.current !== trackIndexRef.current
        ) {
          lastFinishedTrackRef.current = trackIndexRef.current;

          const nextIndex = trackIndexRef.current + 1;

          if (nextIndex < tracks.length) {
            trackIndexRef.current = nextIndex;
            loadedTrackIndexRef.current = nextIndex;

            setTrackIndex(nextIndex);
            setCurrentTime(0);
            setDuration(0);

            player.replace(tracks[nextIndex]);
            activateLockScreen(player, nextIndex);
            player.play();

            setPlayback(nextIndex, true, 0, 0);
          } else {
            player.pause();
            player.seekTo(0);
            setCurrentTime(0);
            setPlaying(false);
            setPlayback(trackIndexRef.current, false, 0, status.duration);
          }
        }
      },
    );

    return () => {
      subscription.remove();
      player.remove();
      playerRef.current = null;
    };
  }, []);

  // Change track when selected from Library
  useEffect(() => {
    const player = playerRef.current;

    if (!player || loadedTrackIndexRef.current === requestedTrack) {
      return;
    }

    trackIndexRef.current = requestedTrack;
    loadedTrackIndexRef.current = requestedTrack;
    lastFinishedTrackRef.current = -1;

    setTrackIndex(requestedTrack);
    setCurrentTime(0);
    setDuration(0);

    player.replace(tracks[requestedTrack]);
    player.play();
    setPlayback(requestedTrack, true, 0, 0);
  }, [requestedTrack]);

  // Load favorite status for the current track
  useEffect(() => {
    async function loadFavoriteStatus() {
      const favorites = await getFavorites();
      setIsFavorite(favorites.includes(trackIndex));
    }

    loadFavoriteStatus();
  }, [trackIndex]);

  // Add or remove favorite
  async function toggleFavorite() {
    if (isFavorite) {
      await removeFavorite(trackIndex);
      setIsFavorite(false);
    } else {
      await addFavorite(trackIndex);
      setIsFavorite(true);
    }
  }
  // Enable lock-screen and notification controls
  function activateLockScreen(player: any, index: number) {
    player.setActiveForLockScreen(
      true,
      {
        title: `Track ${index + 1}`,
        artist: "Haji Aba Jihad",
        albumTitle: "Haji Aba Jihad Manzuma",
      },
      {
        showNextTrack: true,
        showPreviousTrack: true,
        showSeekBackward: true,
        showSeekForward: true,
      },
    );
  }
  // Play or pause
  function togglePlayback() {
    const player = playerRef.current;

    if (!player || !audioReady) return;

    if (playing) {
      player.pause();
    } else {
      activateLockScreen(player, trackIndex);
      player.play();
    }
  }
  useEffect(() => {
    togglePlaybackRef.current = togglePlayback;

    setMiniPlayerToggle(() => togglePlaybackRef.current());

    return () => {
      setMiniPlayerToggle(null);
    };
  }, [setMiniPlayerToggle, playing, audioReady]);

  // Change recording
  function changeTrack(index: number) {
    const player = playerRef.current;

    if (!player) return;

    const nextIndex = (index + tracks.length) % tracks.length;

    trackIndexRef.current = nextIndex;
    loadedTrackIndexRef.current = nextIndex;
    lastFinishedTrackRef.current = -1;

    setTrackIndex(nextIndex);
    setCurrentTime(0);
    setDuration(0);

    player.replace(tracks[nextIndex]);
    activateLockScreen(player, nextIndex);
    player.play();
    setPlayback(nextIndex, true, 0, 0);
  }

  function previousTrack() {
    const player = playerRef.current;

    if (!player) return;

    if (currentTime > 3) {
      player.seekTo(0);
      setCurrentTime(0);
      setPlayback(trackIndex, playing, 0, duration);
      return;
    }

    changeTrack(trackIndex - 1);
  }

  function nextTrack() {
    changeTrack(trackIndex + 1);
  }

  // Rewind or forward by 10 seconds
  function seekBy(seconds: number) {
    const player = playerRef.current;

    if (!player || !audioReady || duration <= 0) return;

    const newTime = Math.max(0, Math.min(duration, currentTime + seconds));

    player.seekTo(newTime);
    setCurrentTime(newTime);
    setPlayback(trackIndex, playing, newTime, duration);
  }

  // Measure progress bar
  function measureProgressBar() {
    progressBarRef.current?.measureInWindow((x, y, width) => {
      setProgressBarX(x);
      setProgressWidth(width);
    });
  }

  // Seek to clicked position
  function seekToPosition(event: any) {
    const player = playerRef.current;

    if (!player || !audioReady || duration <= 0 || progressWidth <= 0) {
      return;
    }

    const nativeEvent = event.nativeEvent;

    let clickX: number;

    if (Number.isFinite(nativeEvent.pageX)) {
      clickX = nativeEvent.pageX - progressBarX;
    } else if (Number.isFinite(nativeEvent.locationX)) {
      clickX = nativeEvent.locationX;
    } else if (Number.isFinite(nativeEvent.offsetX)) {
      clickX = nativeEvent.offsetX;
    } else {
      return;
    }

    clickX = Math.max(0, Math.min(progressWidth, clickX));

    const percentage = clickX / progressWidth;
    const newTime = duration * percentage;

    player.seekTo(newTime);
    setCurrentTime(newTime);
    setPlayback(trackIndex, playing, newTime, duration);
  }

  const progress =
    duration > 0 ? Math.min((currentTime / duration) * 100, 100) : 0;

  return (
    <View style={styles.container}>
      <Text style={styles.bismillah}>
        بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ
      </Text>

      <Text style={styles.title}>Haji Aba Jihad Manzuma</Text>

      <View style={styles.cover}>
        <Text style={styles.coverIcon}>☪</Text>
        <Text style={styles.coverText}>MANZUMA</Text>
      </View>

      <Text style={styles.trackTitle}>
        {t("track")} {trackIndex + 1}
      </Text>
      <Text style={styles.trackCount}>
        {trackIndex + 1} / {tracks.length} {t("recordings")}
      </Text>

      {/* Favorite button */}
      <Pressable style={styles.favoriteButton} onPress={toggleFavorite}>
        <Text style={styles.favoriteText}>
          {isFavorite ? `★ ${t("removeFavorite")}` : `☆ ${t("addFavorite")}`}
        </Text>
      </Pressable>

      {/* Progress bar */}
      <View style={styles.progressContainer}>
        <Pressable
          ref={progressBarRef}
          style={styles.progressBackground}
          onLayout={measureProgressBar}
          onPress={seekToPosition}
        >
          <View style={[styles.progressFill, { width: `${progress}%` }]} />
        </Pressable>

        <View style={styles.timeRow}>
          <Text style={styles.timeText}>{formatTime(currentTime)}</Text>

          <Text style={styles.timeText}>{formatTime(duration)}</Text>
        </View>
      </View>

      {/* Rewind and forward */}
      <View style={styles.seekControls}>
        <Pressable style={styles.seekButton} onPress={() => seekBy(-10)}>
          <Text style={styles.seekIcon}>↶ 10s</Text>
          <Text style={styles.controlLabel}>{t("rewind")}</Text>
        </Pressable>

        <Pressable style={styles.seekButton} onPress={() => seekBy(10)}>
          <Text style={styles.seekIcon}>10s ↷</Text>
          <Text style={styles.controlLabel}>{t("forward")}</Text>
        </Pressable>
      </View>

      {/* Previous, Play/Pause and Next */}
      <View style={styles.controls}>
        <Pressable style={styles.skipButton} onPress={previousTrack}>
          <Text style={styles.skipText}>|◀</Text>
          <Text style={styles.controlLabel}>{t("previous")}</Text>
        </Pressable>

        <Pressable
          style={styles.playButton}
          onPress={togglePlayback}
          disabled={!audioReady}
        >
          <Text style={styles.playText}>
            {!audioReady ? "..." : playing ? "Ⅱ" : "▶"}
          </Text>
        </Pressable>

        <Pressable style={styles.skipButton} onPress={nextTrack}>
          <Text style={styles.skipText}>▶|</Text>
          <Text style={styles.controlLabel}>{t("next")}</Text>
        </Pressable>
      </View>

      <Text style={styles.info}>
        {!audioReady
          ? t("loadingAudio")
          : playing
            ? t("nowPlaying")
            : t("audioReady")}
      </Text>

      <Text style={styles.offline}>♫ {t("tagline")}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#073b2a",
    alignItems: "center",
    justifyContent: "center",
    padding: 20,
  },

  bismillah: {
    color: "#d4af37",
    fontSize: 23,
    marginBottom: 20,
  },

  title: {
    color: "#ffffff",
    fontSize: 24,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 25,
  },

  cover: {
    width: 170,
    height: 170,
    borderRadius: 25,
    backgroundColor: "#0b5039",
    borderWidth: 2,
    borderColor: "#d4af37",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 25,
  },

  coverIcon: {
    color: "#d4af37",
    fontSize: 65,
  },

  coverText: {
    color: "#ffffff",
    fontSize: 15,
    fontWeight: "bold",
    letterSpacing: 3,
  },

  trackTitle: {
    color: "#d4af37",
    fontSize: 25,
    fontWeight: "bold",
  },

  trackCount: {
    color: "#ffffff",
    fontSize: 14,
    marginTop: 8,
  },

  favoriteButton: {
    marginTop: 15,
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 20,
    backgroundColor: "#0b5039",
    borderWidth: 1,
    borderColor: "#d4af37",
  },

  favoriteText: {
    color: "#d4af37",
    fontSize: 14,
    fontWeight: "bold",
  },

  progressContainer: {
    width: "85%",
    maxWidth: 450,
    marginTop: 30,
  },

  progressBackground: {
    height: 14,
    backgroundColor: "#426b5b",
    borderRadius: 10,
    overflow: "hidden",
    justifyContent: "center",
    cursor: "pointer" as any,
  },

  progressFill: {
    height: "100%",
    backgroundColor: "#d4af37",
    borderRadius: 10,
  },

  timeRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 8,
  },

  timeText: {
    color: "#ffffff",
    fontSize: 12,
  },

  seekControls: {
    flexDirection: "row",
    justifyContent: "center",
    gap: 65,
    marginTop: 22,
  },

  seekButton: {
    alignItems: "center",
    padding: 8,
  },

  seekIcon: {
    color: "#d4af37",
    fontSize: 20,
    fontWeight: "bold",
  },

  controls: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 35,
    marginTop: 22,
  },

  skipButton: {
    alignItems: "center",
    padding: 10,
  },

  skipText: {
    color: "#ffffff",
    fontSize: 27,
  },

  controlLabel: {
    color: "#ffffff",
    fontSize: 12,
    marginTop: 5,
  },

  playButton: {
    width: 75,
    height: 75,
    borderRadius: 40,
    backgroundColor: "#d4af37",
    alignItems: "center",
    justifyContent: "center",
  },

  playText: {
    color: "#073b2a",
    fontSize: 30,
    fontWeight: "bold",
  },

  info: {
    color: "#ffffff",
    marginTop: 20,
    fontSize: 14,
  },

  offline: {
    color: "#d4af37",
    fontSize: 13,
    marginTop: 25,
  },
});
