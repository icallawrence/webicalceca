import { useRef, useState } from "react";
import Heart from "./components/utils/Heart";
import Page1 from "./components/Page1";
import Page2 from "./components/Page2";
import Page3 from "./components/Page3";
import Page4 from "./components/Page4";

export default function App() {
  const audioRef = useRef(null);
  const [started, setStarted] = useState(false);

  const startMusic = () => {
    if (audioRef.current) {
      audioRef.current.volume = 0.8; // volume lebih keras
      audioRef.current
        .play()
        .then(() => console.log("Musik playing 🎵"))
        .catch((e) => console.log("Autoplay blocked:", e));
      setStarted(true);
    }
  };

  return (
    <>
      {/* Audio element di public folder */}
      <audio ref={audioRef} src="/yourmusic.mp3" loop preload="auto" />

      {/* Floating hearts */}
      <Heart />

      {/* Halaman awal tombol start */}
      {!started ? (
        <div className="flex items-center justify-center h-screen bg-gradient-to-br from-pink-400 via-purple-400 to-indigo-500">
          <button
            onClick={startMusic}
            className="bg-white/40 px-6 py-3 rounded-full text-pink-600 font-bold text-lg shadow-lg hover:scale-105 transition"
          >
            Klik untuk dengar musik 💖
          </button>
        </div>
      ) : (
        <div className="snap-y snap-mandatory overflow-y-scroll h-screen">
          <section className="snap-start"><Page1 /></section>
          <section className="snap-start"><Page2 /></section>
          <section className="snap-start"><Page3 /></section>
          <section className="snap-start"><Page4 audioRef={audioRef} /></section>
        </div>
      )}
    </>
  );
}
