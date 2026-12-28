"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, MotionConfig } from "framer-motion";

export default function Hero() {
  return (
    <section className="relative flex min-h-[640px] items-center justify-center overflow-hidden bg-navy">
      <Image src="/hero.jpg" alt="" fill priority sizes="100vw" className="object-cover" />
      <div className="absolute inset-0 bg-navy/65" />

      <MotionConfig reducedMotion="user">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="relative flex flex-col items-center gap-6 px-6 py-12 text-center text-white"
        >
          <h1 className="max-w-3xl text-4xl font-extrabold uppercase leading-tight md:text-6xl">
            Come home to a sparkling space
          </h1>
          <p className="text-lg">Home and office cleaning, done with care.</p>
          <Link
            href="/quote"
            className="rounded bg-gold px-10 py-4 font-semibold uppercase text-navy transition-transform hover:-translate-y-1"
          >
            Get a quote
          </Link>
        </motion.div>
      </MotionConfig>
    </section>
  );
}