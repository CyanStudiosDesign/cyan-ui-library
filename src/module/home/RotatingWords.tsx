"use client";

import { useEffect, useState } from "react";

const words = [
  "Interfaces",
  "Dashboards",
  "Design Systems",
  "Admin Panels",
  "Applications",
];

export default function RotatingWords() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % words.length);
    }, 2500);

    return () => clearInterval(timer);
  }, []);

  return <span className="rotating-word">{words[index]}</span>;
}
