"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { joinHref, navLinks, site } from "@/lib/site";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="sticky top-0 z-40 border-b border-ink/12 bg-surface">
      <nav aria-label="Main" className="wrap flex h-[72px] items-center justify-between gap-6">
        <Link href="/" className="flex items-center gap-3" onClick={() => setOpen(false)}>
          <Image
            src="/logo.jpg"
            alt=""
            width={40}
            height={40}
            loading="eager"
            className="size-10 rounded-full"
          />
          <span className="font-pixel text-[19px] tracking-[-0.04em] leading-none">{site.name}</span>
        </Link>

        <div className="flex items-center gap-9">
          <ul className="hidden items-center gap-9 md:flex">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="link-wipe py-1 text-[15px]">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
          <Link
            href={joinHref}
            className="hidden h-11 items-center bg-accent px-5 text-[15px] font-medium text-surface transition-colors hover:bg-ink md:flex"
          >
            Join GroupMe
          </Link>
          <button
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((v) => !v)}
            className="relative -mr-2 size-11 md:hidden"
          >
            <span
              className={`absolute top-1/2 left-2.5 h-0.5 w-6 bg-ink transition-transform duration-300 ${open ? "rotate-45" : "-translate-y-1"}`}
            />
            <span
              className={`absolute top-1/2 left-2.5 h-0.5 w-6 bg-ink transition-transform duration-300 ${open ? "-rotate-45" : "translate-y-1"}`}
            />
          </button>
        </div>
      </nav>

      <div
        id="mobile-menu"
        inert={!open}
        className={`absolute inset-x-0 top-full h-[calc(100dvh-72px)] bg-surface transition-[clip-path,visibility] duration-500 ease-out-expo md:hidden ${open ? "visible [clip-path:inset(0)]" : "invisible [clip-path:inset(0_0_100%_0)]"}`}
      >
        <ul className="wrap pt-6">
          {[...navLinks, { label: "Join GroupMe", href: joinHref }].map((link) => (
            <li key={link.href} className="border-b border-ink/12">
              <Link
                href={link.href}
                onClick={() => setOpen(false)}
                className="heading block py-5 text-[34px]"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </header>
  );
}
