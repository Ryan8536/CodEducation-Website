import Image from "next/image";
import Link from "next/link";
import { channels, navLinks, site } from "@/lib/site";

const social = channels.filter(({ name }) =>
  ["GroupMe", "Discord", "Instagram", "Linktree"].includes(name),
);

export default function Footer() {
  return (
    <footer className="overflow-hidden border-t border-ink/12">
      <div className="wrap grid gap-x-16 gap-y-10 py-14 text-[16px] sm:grid-cols-[1fr_auto_auto]">
        <div className="flex items-start gap-4">
          <Image src="/logo.jpg" alt="" width={64} height={64} className="size-16 rounded-full" />
          <p className="leading-[1.6]">
            {site.tagline}
            <br />
            <span className="text-ink/70">The student-led coding club at FSU</span>
          </p>
        </div>
        <nav aria-label="Footer">
          <ul className="space-y-2">
            {navLinks.map(({ label, href }) => (
              <li key={href}>
                <Link href={href} className="link-wipe py-1">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <ul aria-label="Social links" className="space-y-2">
          {social.map(({ name, url }) => (
            <li key={name}>
              <a href={url ?? "/#join"} className="link-wipe py-1">
                {name}
              </a>
            </li>
          ))}
        </ul>
      </div>
      <p
        aria-hidden
        className="rise text-center font-pixel text-[10.5vw] leading-[0.8] tracking-[-0.04em] whitespace-nowrap text-accent select-none"
      >
        {site.name}
      </p>
    </footer>
  );
}
