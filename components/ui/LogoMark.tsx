"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { premiumEase } from "@/lib/motion";

/** Large logo in inner page headers, settling into place as the page loads. */
export function LogoMark() {
  return (
    <motion.div
      aria-hidden
      initial={{ opacity: 0, scale: 0.86 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 1.1, ease: premiumEase, delay: 0.15 }}
      className="pointer-events-none select-none"
    >
      <Image
        src="/assets/Images/Cricle Logo Image.png"
        alt=""
        width={300}
        height={300}
        loading="eager"
        className="h-[18.75rem] w-[18.75rem]"
      />
    </motion.div>
  );
}
