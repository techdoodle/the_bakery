"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { ComponentProps } from "react";

type Props = ComponentProps<typeof motion.div> & {
  delay?: number;
};

export function MotionInView({ delay = 0, children, ...props }: Props) {
  const prefersReduced = useReducedMotion();

  return (
    <motion.div
      initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 10 }}
      whileInView={prefersReduced ? { opacity: 1 } : { opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-10% 0px" }}
      transition={{ duration: prefersReduced ? 0 : 0.5, ease: "easeOut", delay }}
      {...props}
    >
      {children}
    </motion.div>
  );
}

