"use client";

import Link from "next/link";
import { Heart } from "lucide-react";
import { motion } from "framer-motion";
import { products } from "@/lib/data/site-content";

export function FloatingProductCards() {
  return (
    <div className="pointer-events-none absolute inset-0 hidden lg:block" aria-hidden>
      {products.slice(0, 4).map((product, idx) => {
        const positions = [
          "left-[5%] top-[18%]",
          "right-[6%] top-[21%]",
          "left-[11%] bottom-[16%]",
          "right-[11%] bottom-[14%]",
        ];
        return (
          <motion.div
            key={product.id}
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 4 + idx, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
            className={`glass pointer-events-auto absolute w-56 rounded-2xl p-4 ${positions[idx]}`}
          >
            <div className="mb-3 h-24 rounded-xl bg-gradient-to-br from-[#242424] via-[#1a1a1a] to-[#0d0d0d]" />
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-sm text-[#F7F4EE]">{product.name}</p>
                <p className="text-sm text-[#C9A84C]">${product.price}</p>
              </div>
              <Link href={`/product/${product.id}`} className="rounded-full border border-white/15 p-2 text-white/70">
                <Heart size={14} />
              </Link>
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}
