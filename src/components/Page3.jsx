import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";

export default function Page3() {
  // Ambil images dari localStorage jika ada, atau default null
  const [images, setImages] = useState(
    () => JSON.parse(localStorage.getItem("bucinImages")) || [null, null, null, null]
  );

  const frameColors = [
    "from-pink-400 to-purple-400",
    "from-rose-400 to-pink-500",
    "from-fuchsia-400 to-violet-400",
    "from-red-300 to-pink-300",
  ];

  // Simpan ke localStorage tiap kali images berubah
  useEffect(() => {
    localStorage.setItem("bucinImages", JSON.stringify(images));
  }, [images]);

  const handleImageChange = (index, event) => {
    const file = event.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        const newImages = [...images];
        newImages[index] = e.target.result; // simpan base64
        setImages(newImages);
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center h-screen bg-gradient-to-br from-pink-400 via-rose-400 to-purple-500 text-center px-4">
      <h2 className="text-4xl font-bold text-white mb-8 animate-pulse">💖 Our Cute Memories 💖</h2>

      <div className="grid grid-cols-2 gap-6 w-full max-w-3xl">
        {images.map((img, index) => (
          <motion.div
            key={index}
            className={`relative aspect-square rounded-3xl p-1 bg-gradient-to-r ${frameColors[index]} shadow-lg shadow-pink-200`}
            initial={{ opacity: 0, scale: 0.7 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.2, duration: 0.5 }}
          >
            <div className="w-full h-full bg-white rounded-2xl flex items-center justify-center overflow-hidden relative">
              {img ? (
                <motion.img
                  src={img}
                  alt={`frame-${index + 1}`}
                  className="object-cover w-full h-full rounded-2xl"
                  initial={{ scale: 0.9, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ duration: 0.5 }}
                />
              ) : (
                <label className="flex flex-col items-center justify-center text-pink-400 font-medium cursor-pointer hover:scale-105 transition">
                  <span className="text-2xl">📸</span>
                  <span>Upload Photo</span>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => handleImageChange(index, e)}
                    className="hidden"
                  />
                </label>
              )}
            </div>
          </motion.div>
        ))}
      </div>

      <p className="text-lg text-white mt-8 font-semibold animate-pulse">
        🩷 Love you forever 🩷
      </p>
    </div>
  );
}
