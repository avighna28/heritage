// utils/back.js
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

const useBack = () => {
  const navigate = useNavigate();

  useEffect(() => {
    let startX = 0;
    let lastWheelTime = 0;

    const handleTouchStart = (e) => {
      if (e.touches.length === 1) startX = e.touches[0].clientX;
    };

    const handleTouchEnd = (e) => {
      const endX = e.changedTouches[0].clientX;
      const diff = endX - startX;

      if (diff > 100) navigate(-1);
    };

    const handleWheel = (e) => {
      const now = Date.now();
      if (now - lastWheelTime < 500) return;

      if (Math.abs(e.deltaX) > 50 && Math.abs(e.deltaX) > Math.abs(e.deltaY)) {
        navigate(-1);
        lastWheelTime = now;
      }
    };

    window.addEventListener("touchstart", handleTouchStart);
    window.addEventListener("touchend", handleTouchEnd);
    window.addEventListener("wheel", handleWheel, { passive: true });

    return () => {
      window.removeEventListener("touchstart", handleTouchStart);
      window.removeEventListener("touchend", handleTouchEnd);
      window.removeEventListener("wheel", handleWheel);
    };
  }, [navigate]);
};

export default useBack;
