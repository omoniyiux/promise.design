"use client";

import Image from "next/image";
import { motion } from "framer-motion";

const PHOTO_W = 96;
const PHOTO_H = 104;
const GAP = 20;
const ONE_SET_W = 8 * (PHOTO_W + GAP); // 832

const photos = [
  "worker_1.png",
  "worker_2.png",
  "worker_3.png",
  "worker_4.png",
  "worker_5.png",
  "worker_6.png",
  "worker_7.png",
  "worker_8.png",
];
const loopPhotos = [...photos, ...photos];

export default function WorkerPhotoStrip() {
  return (
    <motion.div
      className="pointer-events-none absolute -left-[13px] -top-1 flex"
      style={{ gap: GAP }}
      animate={{ x: -ONE_SET_W }}
      transition={{ duration: 14, ease: "linear", repeat: Infinity }}
    >
      {loopPhotos.map((src, i) => (
        <Image
          key={i}
          src={`/images/${src}`}
          alt=""
          width={PHOTO_W}
          height={PHOTO_H}
          className="object-cover"
          style={{ width: PHOTO_W, height: PHOTO_H }}
          priority={i < 8}
        />
      ))}
    </motion.div>
  );
}
