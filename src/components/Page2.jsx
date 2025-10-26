import { useState, useEffect } from "react";

export default function Page2() {
  // Ambil pesan dari localStorage saat pertama load, atau default
  const [message, setMessage] = useState(
    () => localStorage.getItem("bucinMessage") || "Kamu tuh lucu banget, sumpah 😳💞"
  );
  const [pop, setPop] = useState(null);

  const loveMessages = [
    "Aku sayang kamu lebih dari nasi padang 🍛",
    "Kalau kamu bintang, aku teleskopnya 🌟",
    "Kamu tuh alasan kenapa aku senyum sendiri 🤭",
    "Mau sesibuk apapun, kamu tetep prioritas ❤️",
    "Kamu tuh kayak wifi, bikin hidupku nyambung 😚",
  ];

  // Simpan ke localStorage tiap kali message berubah
  useEffect(() => {
    localStorage.setItem("bucinMessage", message);
  }, [message]);

  const showPop = () => {
    const random = loveMessages[Math.floor(Math.random() * loveMessages.length)];
    setPop(random);
    setTimeout(() => setPop(null), 2500);
  };

  return (
    <div className="flex flex-col items-center justify-center h-screen bg-gradient-to-tr from-rose-400 via-pink-400 to-fuchsia-500 text-center">
      <h2 className="text-4xl font-bold text-white mb-6">Surat Bucin Digital 💌</h2>
      
      <textarea
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        className="w-80 h-40 p-4 rounded-2xl bg-white/30 text-white text-lg font-medium text-center outline-none resize-none placeholder-white/70 shadow-lg"
      />

      <button
        onClick={showPop}
        className="mt-4 bg-white/30 text-white px-6 py-2 rounded-full shadow hover:scale-105 transition"
      >
        Klik aku 😚
      </button>

      {pop && (
        <div className="mt-6 bg-white/40 backdrop-blur-md px-6 py-3 rounded-2xl text-pink-600 font-semibold animate-pulse">
          {pop}
        </div>
      )}
    </div>
  );
}
