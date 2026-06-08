"use client";

import Link from "next/link";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { navigation } from "@/lib/content";

export function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const update = () => setIsScrolled(window.scrollY > 24);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 flex items-center justify-between gap-6 px-4 py-4 transition md:px-8 lg:px-14 ${
        isScrolled ? "bg-white/95 text-ink shadow-[0_10px_30px_rgba(23,32,39,0.08)] backdrop-blur" : "text-white"
      }`}
    >
      <Link href="#home" className="inline-flex items-center gap-3 font-extrabold" aria-label="ShopYourBillboard home">
        <span className="grid size-10 place-items-center rounded-lg border border-current text-xs">SYB</span>
        <span className="max-w-[180px] truncate sm:max-w-none">ShopYourBillboard</span>
      </Link>

      <button
        type="button"
        aria-label="Toggle navigation"
        aria-expanded={isOpen}
        onClick={() => setIsOpen((value) => !value)}
        className="grid size-11 place-items-center rounded-lg border border-current lg:hidden"
      >
        {isOpen ? <X aria-hidden="true" size={21} /> : <Menu aria-hidden="true" size={21} />}
      </button>

      <nav
        aria-label="Primary navigation"
        className={`absolute left-4 right-4 top-[76px] rounded-lg border border-line bg-white p-2 text-ink shadow-panel lg:static lg:flex lg:items-center lg:gap-4 lg:border-0 lg:bg-transparent lg:p-0 lg:text-inherit lg:shadow-none ${
          isOpen ? "block" : "hidden lg:flex"
        }`}
      >
        {navigation.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            onClick={() => setIsOpen(false)}
            className="block rounded-md px-3 py-2 text-sm font-bold opacity-90 transition hover:bg-ink/5 lg:hover:bg-transparent"
          >
            {item.label}
          </Link>
        ))}
        <Link
          href="https://app.shopyourbillboard.com"
          className="mt-1 block rounded-lg border-2 border-[#20d3ff] bg-[#063b8f] px-4 py-2.5 text-center text-sm font-extrabold text-white shadow-[0_0_0_3px_rgba(32,211,255,0.22),0_12px_28px_rgba(6,59,143,0.32)] transition hover:bg-[#052f72] lg:mt-0"
        >
          Login
        </Link>
        <Link
          href="#contact"
          onClick={() => setIsOpen(false)}
          className="mt-1 block rounded-lg bg-gold px-4 py-2 text-center text-sm font-extrabold text-ink lg:mt-0"
        >
          Get Started
        </Link>
      </nav>
    </header>
  );
}
