"use client";

import Link from "next/link";
import { ShoppingCart } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { useCartStore } from "@/store/useCartStore";

/** Green cart pill with a count badge. Pops in only once a plan is in the cart. */
export default function CartButton({ href }: { href: string }) {
  const item = useCartStore((s) => s.item);

  return (
    <AnimatePresence>
      {item && (
        <motion.div
          initial={{ opacity: 0, scale: 0.6 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.6 }}
          transition={{ type: "spring", duration: 0.35, bounce: 0.4 }}
        >
          <Link
            href={href}
            className="relative flex h-12 items-center gap-2 rounded-full bg-[#86d845] px-5 text-white transition-all hover:opacity-90 active:scale-[0.98]"
          >
            <ShoppingCart className="h-5 w-5" strokeWidth={2.2} />
            <span className="text-base font-medium leading-6">Cart</span>
            <span className="absolute -right-0.5 -top-1 flex h-5 min-w-[20px] items-center justify-center rounded-full bg-[#e5484d] px-1 text-xs font-semibold text-white">
              {item.qty}
            </span>
          </Link>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
