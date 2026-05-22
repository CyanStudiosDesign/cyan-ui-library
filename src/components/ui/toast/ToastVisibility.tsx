"use client";

import ToastUi from "./ToastUi";
import { useState, useEffect } from "react";

const ToastVisibility = () => {
  const [showToast, setShowToast] = useState(false);

  const handleToast = () => {
    setShowToast(true);
  };

  useEffect(() => {
    if (!showToast) return;

    const timerId = setTimeout(() => {
      setShowToast(false);
    }, 3000);

    return () => {
      clearTimeout(timerId);
    };
  }, [showToast]);

  return (
    <div className="bg-black h-screen w-full">
      <div className="p-8">
        <button
          onClick={handleToast}
          className="rounded-xl p-4 flex  items-center justify-center gap-4 w-30 h-12 bg-zinc-800  cursor-pointer text-white border border-white/20 "
        >
          Click Me!
        </button>
        {showToast && <ToastUi />}
      </div>
    </div>
  );
};

export default ToastVisibility;
