import { useEffect, useRef, useState } from "react";
import { Volume2, VolumeX } from "lucide-react";

const TRACK = "audio/echoes-of-us.mp3";

export default function MusicToggle() {
  const audioRef = useRef(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.volume = 0.35;
    let cancelled = false;

    const play = () => {
      audio
        .play()
        .then(() => {
          if (!cancelled) setPlaying(true);
        })
        .catch(() => {
          /* tarayıcı otomatik oynatmayı engelledi: ilk etkileşimde tekrar denenir */
        });
    };

    play();

    const onFirstInteraction = (event) => {
      if (audioRef.current && audioRef.current.parentElement?.contains(event.target)) return;
      play();
      window.removeEventListener("pointerdown", onFirstInteraction);
    };

    window.addEventListener("pointerdown", onFirstInteraction);
    return () => {
      cancelled = true;
      window.removeEventListener("pointerdown", onFirstInteraction);
    };
  }, []);

  const toggle = () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (audio.paused) {
      audio.play().then(() => setPlaying(true)).catch(() => setPlaying(false));
    } else {
      audio.pause();
      setPlaying(false);
    }
  };

  return (
    <>
      <audio ref={audioRef} src={TRACK} loop preload="auto" />
      <button
        type="button"
        onClick={toggle}
        aria-label={playing ? "Müziği kapat" : "Müziği aç"}
        aria-pressed={playing}
        className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-ink/80 transition-colors hover:text-ink"
      >
        {playing ? (
          <Volume2 size={14} strokeWidth={1.5} />
        ) : (
          <VolumeX size={14} strokeWidth={1.5} />
        )}
        <span className="hidden md:inline">Müzik</span>
      </button>
    </>
  );
}
