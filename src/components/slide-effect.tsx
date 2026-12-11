'use client'

import { MotionProps, HTMLMotionProps } from "motion/react";
import * as motion from "motion/react-m"
import { useLayoutEffect, useRef, useState } from "react";

interface SlideEffectProps {
  children: React.ReactNode;
  direction?: 'top' | 'bottom' | 'left' | 'right';
  delay?: number;
  duration?: number;
  ease?: [number, number, number, number] | 'easeIn' | 'easeOut' | 'easeInOut' | 'linear';
  isSpring?: boolean
}

export default function SlideEffect(
  { children, direction = 'top', delay = 0.1, duration = 0.7, ease = [1, 0, 0, 1], isSpring = true, className }:
    HTMLMotionProps<'div'> & MotionProps & SlideEffectProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [inBook, setInBook] = useState(false);

  useLayoutEffect(() => {
    setInBook(Boolean(ref.current?.closest(".stf__item")));
  }, []);

  const hidden = {
    opacity: 0,
    y: direction === "top" ? 70 : direction === "bottom" ? -70 : 0,
    x: direction === "left" ? 70 : direction === "right" ? -70 : 0,
  };

  if (inBook) {
    return (
      <div ref={ref} className={className}>
        {children}
      </div>
    );
  }

  return (
    <motion.div
      ref={ref}
      initial={hidden}
      whileInView={{ opacity: 1, y: 0, x: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration, ease, delay, type: isSpring ? "spring" : "" }}
      className={className}
    >
      {children}
    </motion.div>
  )
}
