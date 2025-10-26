import { motion } from "framer-motion";

export default function Page1() {
  return (
    <div className="flex flex-col items-center justify-center h-screen bg-gradient-to-br from-pink-400 via-rose-400 to-purple-500 text-center">
      <motion.h1
        initial={{ opacity: 0, y: -40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="text-6xl font-extrabold text-white drop-shadow-lg"
      >
        Haii Cintaku 💖
      </motion.h1>
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 1 }}
        className="mt-6 text-lg text-white/90 max-w-md"
      >
        Ini bukan web biasa, ini web bucin versi <b>ultimate</b> 😚  
        Geser pelan ya, ada kejutan di setiap halamannya ✨
      </motion.p>
    </div>
  );
}
