import { useState } from "react";
import { motion } from "framer-motion";

export default function Page4({ audioRef }) {
  const [playing, setPlaying] = useState(true);

  const togglePlay = () => {
    if (playing) audioRef.current.pause();
    else audioRef.current.play();
    setPlaying(!playing);
  };

  return (
    <div className="flex flex-col items-center justify-center h-screen bg-gradient-to-br from-pink-500 via-purple-500 to-indigo-500 text-center">
      <motion.h2
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
        className="text-4xl font-bold text-white mb-6"
      >
        Penutup dari aku 💞
      </motion.h2>

      <button
        onClick={togglePlay}
        className="bg-white/30 backdrop-blur-md text-white text-lg px-6 py-3 rounded-full shadow-lg hover:bg-white/40 transition"
      >
        {playing ? "⏸ Pause Music" : "▶️ Play Music"}
      </button>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="mt-8 text-lg text-white/90 max-w-md"
      >
        Kamu tuh bukan cuma bagian dari hari-hariku...  
        tapi <b>alasan</b> kenapa aku senyum setiap hari 🥺💘  
        Love you Sayangg~ 💫
      </motion.p>
    </div>
  );
}
