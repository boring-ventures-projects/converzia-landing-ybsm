"use client";

import * as React from 'react';
import { motion } from 'framer-motion';

export function TestimonialCard ({ handleShuffle, testimonial, position, id, author, avatar, role }: {
  handleShuffle: () => void;
  testimonial: string;
  position: string;
  id: number;
  author: string;
  avatar: string;
  role: string;
}) {
  const dragRef = React.useRef(0);
  const isFront = position === "front";

  return (
    <motion.div
      style={{
        zIndex: position === "front" ? "2" : position === "middle" ? "1" : "0"
      }}
      animate={{
        rotate: position === "front" ? "-8deg" : position === "middle" ? "0deg" : "8deg",
        x: position === "front" ? "0%" : position === "middle" ? "40%" : "80%"
      }}
      drag={true}
      dragElastic={0.35}
      dragListener={isFront}
      dragConstraints={{
        top: 0,
        left: 0,
        right: 0,
        bottom: 0
      }}
      onDragStart={(e) => {
        dragRef.current = 'clientX' in e ? e.clientX : 0;
      }}
      onDragEnd={(e) => {
        const currentX = 'clientX' in e ? e.clientX : 0;
        if (dragRef.current - currentX > 150) {
          handleShuffle();
        }
        dragRef.current = 0;
      }}
      transition={{ duration: 0.35 }}
      className={`absolute left-0 top-0 grid h-[400px] w-[220px] sm:h-[420px] sm:w-[260px] md:h-[460px] md:w-[360px] lg:h-[500px] lg:w-[400px] select-none place-content-start space-y-1 sm:space-y-1.5 md:space-y-2 lg:space-y-3 rounded-xl border border-gray-200 dark:border-white/10 bg-white dark:bg-white/5 p-3 sm:p-4 md:p-5 lg:p-6 shadow-lg backdrop-blur-md hover:bg-gray-50 dark:hover:bg-white/10 ${
        isFront ? "cursor-grab active:cursor-grabbing" : ""
      }`}
    >
      <img
        src={avatar}
        alt={`Avatar of ${author}`}
        className="pointer-events-none mx-auto h-12 w-12 sm:h-14 sm:w-14 md:h-24 md:w-24 lg:h-28 lg:w-28 rounded-full object-cover mt-2 sm:mt-3"
      />
      <span className="text-center text-[11px] sm:text-xs md:text-sm lg:text-base italic text-gray-600 dark:text-zinc-300 leading-relaxed px-1">"{testimonial}"</span>
      <div className="space-y-0.5">
        <span className="text-center text-[9px] sm:text-[10px] md:text-xs lg:text-sm font-medium text-converzia-lime block">{author}</span>
        <span className="text-center text-[7px] sm:text-[8px] md:text-[9px] lg:text-xs text-zinc-400 block">{role}</span>
      </div>
    </motion.div>
  );
}
