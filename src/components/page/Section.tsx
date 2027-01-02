import type { ReactNode } from "react";

/** Heading on the left, content on the right, stacked on small screens. */
export default function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="grid gap-6 border-t border-white/[0.09] py-12 lg:grid-cols-[280px_1fr] lg:gap-12">
      <h2 className="font-display text-[26px] leading-[1.2] text-white">{title}</h2>
      <div>{children}</div>
    </section>
  );
}
