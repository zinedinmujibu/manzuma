
import {
  createContext,
  useCallback,
  useContext,
  useState,
} from "react";

type PlaybackContextType = {
  currentTrackIndex: number | null;
  isPlaying: boolean;
  currentTime: number;
  duration: number;
  setPlayback: (
    trackIndex: number,
    playing: boolean,
    currentTime?: number,
    duration?: number,
  ) => void;
  miniPlayerToggle: (() => void) | null;
  setMiniPlayerToggle: (toggle: (() => void) | null) => void;
};

const PlaybackContext = createContext<PlaybackContextType | undefined>(
  undefined,
);

export function PlaybackProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [currentTrackIndex, setCurrentTrackIndex] = useState<number | null>(
    null,
  );
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);

  const [miniPlayerToggle, setMiniPlayerToggleState] = useState<
    (() => void) | null
  >(null);

  const setPlayback = useCallback(
    (
      trackIndex: number,
      playing: boolean,
      time?: number,
      totalDuration?: number,
    ) => {
      setCurrentTrackIndex(trackIndex);
      setIsPlaying(playing);

      if (time !== undefined) {
        setCurrentTime(time);
      }

      if (totalDuration !== undefined) {
        setDuration(totalDuration);
      }
    },
    [],
  );

  const setMiniPlayerToggle = useCallback((toggle: (() => void) | null) => {
    setMiniPlayerToggleState(() => toggle);
  }, []);

  return (
    <PlaybackContext.Provider
      value={{
        currentTrackIndex,
        isPlaying,
        currentTime,
        duration,
        setPlayback,
        miniPlayerToggle,
        setMiniPlayerToggle,
      }}
    >
      {children}
    </PlaybackContext.Provider>
  );
}

export function usePlayback() {
  const context = useContext(PlaybackContext);

  if (!context) {
    throw new Error("usePlayback must be used inside PlaybackProvider");
  }

  return context;
}
