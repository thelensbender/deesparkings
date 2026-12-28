"use client";

import Link from "next/link";
import { useState } from "react";

const links = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/about", label: "About" },
  { href: "/gallery", label: "Gallery" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <header className="sticky top-0 z-50 bg-white text-navy shadow-sm">
      <nav className="mx-auto flex  items-center justify-between px-10 py-4">
        <Link href="/" onClick={close} className="font-serif text-2xl">
          DeeSparklings
        </Link>

        <button
          type="button"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-label={open ? "Close menu" : "Open menu"}
          className="flex h-11 w-11 items-center justify-center text-3xl md:hidden"
        >
          {open ? "×" : "☰"}
        </button>

        <ul
          className={`${open ? "flex" : "hidden"} absolute left-0 top-full w-full flex-col gap-1 bg-white px-5 pb-5 shadow-md md:static md:flex md:w-auto md:flex-row md:items-center md:gap-6 md:p-0 md:shadow-none`}
        >
          {links.map((link) => (
            <li key={link.href}>
              <Link href={link.href} onClick={close} className="block py-3 hover:opacity-70">
                {link.label}
              </Link>
            </li>
          ))}
          <li>
            <Link
              href="/quote"
              onClick={close}
              className="inline-block rounded-full bg-gold px-6 py-3 font-semibold"
            >
              Get a quote
            </Link>
          </li>
        </ul>
      </nav>
    </header>
  );
}