"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

export function HeroBrandTitle() {
  const titleRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (!titleRef.current) return;

    gsap.to(titleRef.current, {
      backgroundPositionX: "200%",
      duration: 5,
      ease: "none",
      repeat: -1,
    });
  }, []);

  return (
    <h1
      ref={titleRef}
      className="gold-text mt-3 text-4xl font-semibold tracking-[0.18em] md:text-6xl"
      style={{ backgroundSize: "200% auto", backgroundPositionX: "0%" }}
    >
      QUBBA&apos;S COLLECTION
    </h1>
  );
}
