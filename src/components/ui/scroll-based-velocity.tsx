"use client";

import { useRef, useEffect, useState } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";

interface VelocityScrollProps {
  children: React.ReactNode;
  default_velocity?: number;
  className?: string;
}

export const VelocityScroll = ({ 
  children, 
  default_velocity = 1, 
  className 
}: VelocityScrollProps) => {
  const [isHovered, setIsHovered] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const baseVelocity = -default_velocity;
  const baseY = useTransform(scrollYProgress, [0, 1], [0, -100]);
  const smoothVelocity = useSpring(baseVelocity, {
    damping: 50,
    stiffness: 400,
  });
  const velocity = useTransform(smoothVelocity, (value) => baseY.get() + value);

  return (
    <motion.div
      ref={ref}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      style={{ y: isHovered ? 0 : velocity }}
      className={className}
    >
      {children}
    </motion.div>
  );
};
