"use client";

import { useEffect, useState } from "react";

const links = [
  { href: "#about", label: "About" },
  { href: "#hobby", label: "Interests" },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className={`px-gutter fixed inset-x-0 top-0 z-10 flex items-center justify-between py-[18px] transition-[background,box-shadow,color] duration-300 ${
        scrolled
          ? "text-ink bg-white/90 shadow-[0_1px_0_var(--color-line)] backdrop-blur-md"
          : "text-white"
      }`}
    >
      <a href="#top" className="text-[15px] font-extrabold tracking-[.14em]">
        DONGKYU
        <span className={scrolled ? "text-brand" : "text-brand-bright"}>.</span>
      </a>
      <div className="hidden gap-7 text-sm font-medium opacity-90 sm:flex">
        {links.map((l) => (
          <a key={l.href} href={l.href} className="hover:opacity-65">
            {l.label}
          </a>
        ))}
      </div>
    </nav>
  );
}
