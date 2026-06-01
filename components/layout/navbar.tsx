"use client";

import Link from "next/link";
import { Heart, Search, ShoppingBag, User } from "lucide-react";
import { navLinks } from "@/lib/data/site-content";

export function Navbar() {
  const iconActions = [
    { icon: Search, label: "Search" },
    { icon: Heart, label: "Wishlist" },
    { icon: User, label: "Account" },
    { icon: ShoppingBag, label: "Cart" },
  ];

  return (
    <header className="glass fixed inset-x-4 top-4 z-50 rounded-2xl px-5 py-3 md:inset-x-10">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4">
        <Link href="/" className="gold-text text-lg font-semibold tracking-[0.2em]">
          Qubba&apos;s Collection
        </Link>
        <nav className="hidden items-center gap-5 text-sm text-white/80 lg:flex">
          {navLinks.map((link) => (
            <Link
              key={link}
              href={link === "Home" ? "/" : `/${link.toLowerCase().replace(/\s+/g, "-")}`}
              className="transition hover:text-[#C9A84C]"
            >
              {link}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2 text-white/80">
          {iconActions.map(({ icon: Icon, label }) => (
            <button
              key={label}
              aria-label={label}
              className="rounded-full border border-white/15 p-2 transition hover:border-[#C9A84C] hover:text-[#C9A84C]"
            >
              <Icon size={16} />
            </button>
          ))}
        </div>
      </div>
    </header>
  );
}
