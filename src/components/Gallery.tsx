"use client";

import Image from "next/image";
import { useState } from "react";

export default function Gallery() {
  const [position, setPosition] = useState(50);

  return (
    <section className="bg-white px-6 py-20 text-navy">
      <div className="mx-auto max-w-3xl">
        <h2 className="mb-8 font-serif text-4xl">Before and after</h2>
        <div className="relative aspect-[4/3] overflow-hidden rounded-2xl has-[:focus-visible]:ring-4 has-[:focus-visible]:ring-gold">
          <Image src="/after.png" alt="Room after cleaning" fill sizes="(max-width: 768px) 100vw, 768px" className="object-cover" />
          <Image
            src="/before.png"
            alt="Room before cleaning"
            fill
            sizes="(max-width: 768px) 100vw, 768px"
            className="object-cover"
            style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
          />
          <div className="absolute inset-y-0 w-1 -translate-x-1/2 bg-gold" style={{ left: `${position}%` }} />
          <input
            type="range"
            min={0}
            max={100}
            value={position}
            onChange={(e) => setPosition(Number(e.target.value))}
            aria-label="Slide to compare before and after"
            className="absolute inset-0 h-full w-full cursor-ew-resize opacity-0"
          />
        </div>
        <p className="mt-3 text-center">Drag to compare</p>
      </div>
    </section>
  );
}