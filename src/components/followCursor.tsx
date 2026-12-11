"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";

interface FollowCursorProps {
  size?: number;
  color?: string;
  delay?: number;
}

const FollowCursor = ({
  size = 8,
  color = "black",
  delay = 0.05,
}: FollowCursorProps) => {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isVisible, setIsVisible] = useState(false);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const motionMedia = window.matchMedia("(prefers-reduced-motion: reduce)");
    const touchMedia = window.matchMedia(
      "(hover: none), (pointer: coarse), (max-width: 767px)",
    );
    const sync = () => setEnabled(!motionMedia.matches && !touchMedia.matches);
    sync();
    motionMedia.addEventListener("change", sync);
    touchMedia.addEventListener("change", sync);
    return () => {
      motionMedia.removeEventListener("change", sync);
      touchMedia.removeEventListener("change", sync);
    };
  }, []);

  useEffect(() => {
    if (!enabled) return;
    const updateMousePosition = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY });
      setIsVisible(true);
    };

    window.addEventListener("mousemove", updateMousePosition);

    return () => {
      window.removeEventListener("mousemove", updateMousePosition);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <motion.div
      className="pointer-events-none fixed"
      animate={{
        x: position.x - size / 2,
        y: position.y - size / 2,
      }}
      transition={{
        type: "spring",
        mass: 0.5,
        damping: 20,
        stiffness: 300,
        duration: delay,
      }}
      style={{
        width: size,
        zIndex: 9999999,
        height: size,
        borderRadius: "50%",
        backgroundColor: color,
        opacity: isVisible ? 1 : 0,
      }}
    />
  );
};

export default FollowCursor;