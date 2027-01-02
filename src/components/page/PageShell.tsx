import type { ReactNode } from "react";
import Navbar from "@/components/Navbar";
import Footer from "./Footer";

type PageShellProps = {
  title: string;
  intro: string;
  /** Optional element beside the title, such as a CodeCard. */
  aside?: ReactNode;
  children: ReactNode;
};

/** Navbar, page header and footer shared by every page except the homepage. */
export default function PageShell({ title, intro, aside, children }: PageShellProps) {
  return (
    <div className="relative isolate flex flex-1 flex-col overflow-x-clip">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[560px] bg-[linear-gradient(100deg,#101e2d_0%,#0c1827_45%,#06101b_100%)] [mask-image:linear-gradient(to_bottom,black_55%,transparent)]"
      />
      <Navbar />
      <main className="mx-auto w-full max-w-[1100px] flex-1 px-5 pb-24 sm:px-8">
        <header className="flex flex-col gap-10 pt-14 pb-16 sm:pt-20 lg:flex-row lg:items-center lg:justify-between lg:gap-16">
          <div className="max-w-[640px]">
            <h1 className="font-display text-[clamp(38px,6vw,64px)] leading-[1.02] font-normal tracking-[0.01em] text-balance text-white [font-stretch:94%]">
              {title}
            </h1>
            <p className="mt-6 max-w-[56ch] text-[17px] leading-[28px] text-[#a9b6c6] sm:text-[19px] sm:leading-[30px]">
              {intro}
            </p>
          </div>
          {aside && <div className="hidden shrink-0 lg:block">{aside}</div>}
        </header>
        {children}
      </main>
      <Footer />
    </div>
  );
}
