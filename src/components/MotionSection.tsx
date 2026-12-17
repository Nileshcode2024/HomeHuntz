"use client";

import { motion, MotionConfig } from "framer-motion";
import type { ReactNode } from "react";

export function MotionFade({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <MotionConfig reducedMotion="user">
      <motion.div
        initial={false}
        whileInView={{ y: [8, 0] }}
        viewport={{ once: true, amount: 0.1 }}
        transition={{ duration: 0.35, ease: "easeOut" }}
        className={className}
      >
        {children}
      </motion.div>
    </MotionConfig>
  );
}
