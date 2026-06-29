import { useState, useRef, useCallback } from "react";
import "./CursorTrail.css";

export default function CursorTrail({ children, extraClass = "" }) {
  const [trail, setTrail] = useState([]);
  const lastPos = useRef({ x: 0, y: 0 });
  const imageIndex = useRef(0);

  const images = [
    "/img/cursor/Apple.png",
    "/img/cursor/Cyan.jpg",
    "/img/cursor/Cybercup.png",
    "/img/cursor/Realm.png",
  ];

  const DISTANCE_THRESHOLD = 120;

  const handleMouseMove = useCallback((e) => {
    const x = e.pageX;
    const y = e.pageY;

    const dx = x - lastPos.current.x;
    const dy = y - lastPos.current.y;
    const distance = Math.sqrt(dx * dx + dy * dy);

    if (distance > DISTANCE_THRESHOLD) {
      lastPos.current = { x, y };

      const id = Date.now() + Math.random();
      const img = images[imageIndex.current];
      imageIndex.current = (imageIndex.current + 1) % images.length;

      setTrail((prev) => [...prev, { id, x, y, img, isRemoving: false }]);

      setTimeout(() => {
        setTrail((prev) =>
          prev.map((t) => (t.id === id ? { ...t, isRemoving: true } : t))
        );
        setTimeout(() => {
          setTrail((prev) => prev.filter((t) => t.id !== id));
        }, 500);
      }, 100);
    }
  }, []);

  return (
    <div
      data-cursor="close"
      role="presentation"
      className={`cursor-trail-root ${extraClass}`}
      onMouseMove={handleMouseMove}
    >
      {children}
      {trail.map((t) => (
        <img
          key={t.id}
          src={t.img}
          alt=""
          className={`cursor-trail-img ${t.isRemoving ? "scale-blur-out" : ""}`}
          style={{ top: t.y, left: t.x }}
        />
      ))}
    </div>
  );
}
