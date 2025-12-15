import { useCallback, useRef } from "react";

const DISPENSE_SOUND_URL = "https://assets.mixkit.co/active_storage/sfx/2003/2003-preview.mp3";
const CHIME_SOUND_URL = "https://assets.mixkit.co/active_storage/sfx/2869/2869-preview.mp3";

export function useSound() {
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const playDispenseSound = useCallback(() => {
    try {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current.currentTime = 0;
      }
      audioRef.current = new Audio(DISPENSE_SOUND_URL);
      audioRef.current.volume = 0.5;
      audioRef.current.play().catch(() => {
      });
    } catch {
    }
  }, []);

  const playChimeSound = useCallback(() => {
    try {
      const chime = new Audio(CHIME_SOUND_URL);
      chime.volume = 0.4;
      chime.play().catch(() => {
      });
    } catch {
    }
  }, []);

  return { playDispenseSound, playChimeSound };
}
