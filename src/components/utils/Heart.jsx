import { useEffect, useState } from "react";

export default function Heart() {
  const [hearts, setHearts] = useState([]);

  useEffect(() => {
    const interval = setInterval(() => {
      const size = Math.random() * 20 + 20;
      const left = Math.random() * 100;
      const color = ["#ff8da1", "#ff5c8d", "#ff99c8", "#ffa3f5"][Math.floor(Math.random()*4)];
      const newHeart = { id: Date.now(), size, left, color };
      setHearts((prev) => [...prev, newHeart]);
      setTimeout(() => setHearts((prev) => prev.filter(h => h.id !== newHeart.id)), 5000);
    }, 300);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="pointer-events-none fixed inset-0 z-50 overflow-hidden">
      {hearts.map((heart) => (
        <div
          key={heart.id}
          style={{
            position: "absolute",
            left: `${heart.left}%`,
            width: `${heart.size}px`,
            height: `${heart.size}px`,
            backgroundColor: heart.color,
            clipPath: "polygon(50% 0%, 61% 13%, 75% 13%, 84% 25%, 84% 38%, 50% 100%, 16% 38%, 16% 25%, 25% 13%, 39% 13%)",
            transform: `translateY(0) rotate(${Math.random()*45-22}deg)`,
            animation: "floatUp 5s linear forwards",
          }}
        />
      ))}
      <style>{`
        @keyframes floatUp {
          0% { transform: translateY(0) rotate(0deg); opacity: 1; }
          100% { transform: translateY(-600px) rotate(360deg); opacity: 0; }
        }
      `}</style>
    </div>
  );
}
