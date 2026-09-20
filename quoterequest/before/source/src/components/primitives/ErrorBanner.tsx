"use client";

import { useEffect } from "react";
import { motion, useAnimationControls } from "framer-motion";
import AlertFill from "@/assets/icons/alert_fill.svg";

const AUTO_DISMISS_MS = 4000;
const EXIT_MS = 280;

export default function ErrorBanner({
  message,
  onDismiss,
}: {
  message: string;
  onDismiss?: () => void;
}) {
  const progress = useAnimationControls();

  useEffect(() => {
    progress.set({ width: "100%" });
    progress.start({ width: "0%", transition: { duration: AUTO_DISMISS_MS / 1000, ease: "linear" } });

    const timer = setTimeout(() => {
      onDismiss?.();
    }, AUTO_DISMISS_MS - EXIT_MS);

    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [message]);

  return (
    <motion.div
      initial={{ y: -72, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      exit={{ y: -72, opacity: 0 }}
      transition={{ type: "spring", stiffness: 300, damping: 26 }}
      className="relative flex items-center gap-2 overflow-hidden rounded-3xl bg-brand-error px-3 pb-4 pt-3"
    >
      <AlertFill width={20} height={20} className="text-white shrink-0" />
      <p className="flex-1 text-sm font-medium leading-tight text-white">{message}</p>
      <motion.div
        animate={progress}
        className="absolute bottom-0 left-0 h-[3px] rounded bg-white/45"
      />
    </motion.div>
  );
}
