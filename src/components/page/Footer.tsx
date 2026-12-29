import Link from "next/link";
import { channels } from "@/content/club";
import { navLinks, site } from "@/lib/site";

const linkClass = "text-slate-300 transition-colors hover:text-white";

export default function Footer() {
  return (
    <footer className="border-t border-white/[0.09] bg-ink-950">
      <div className="mx-auto flex w-full max-w-[1100px] flex-col gap-8 px-5 py-12 text-[15px] sm:px-8 md:flex-row md:items-start md:justify-between">
        <div>
          <p className="font-semibold text-white">{site.name}</p>
          <p className="mt-1 text-[#a9b6c6]">A student organization at Florida State University</p>
        </div>
        <nav aria-label="Footer" className="flex gap-16">
          <ul className="space-y-3">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className={linkClass}>
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
          <ul className="space-y-3">
            {channels
              .filter((channel) => channel.url)
              .map((channel) => (
                <li key={channel.name}>
                  <a href={channel.url} className={linkClass}>
                    {channel.name}
                  </a>
                </li>
              ))}
          </ul>
        </nav>
      </div>
    </footer>
  );
}
