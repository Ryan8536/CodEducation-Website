import type { Metadata } from "next";
import CodeCard, { tone, type Line } from "@/components/hero/CodeCard";
import DraftTag from "@/components/page/DraftTag";
import PageShell from "@/components/page/PageShell";
import Section from "@/components/page/Section";
import { eboard, mission, sponsors, whatWeDo } from "@/content/club";
import { showDrafts } from "@/lib/drafts";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: `About | ${site.name}`,
  description: mission,
};

const card: Line[] = [
  [["def ", tone.kw], ["can_join"], ["(student):", tone.punct]],
  [["  # any major, any level", tone.muted]],
  [["  return ", tone.kw], ["True", tone.value]],
];

export default function AboutPage() {
  const officers = eboard.filter((officer) => showDrafts || !officer.draft);
  const shownSponsors = sponsors.filter((sponsor) => showDrafts || !sponsor.draft);

  return (
    <PageShell
      title="A coding club for every major"
      intro="You don’t need to study computer science, own a fancy laptop or have written a line of code before. If you’re an FSU student and you’re curious, you’re in."
      aside={
        <CodeCard
          label="PY"
          labelClassName="bg-brand-sky text-ink-950"
          lines={card}
          caret
          className="w-[300px] rotate-[3deg]"
        />
      }
    >
      <Section title="Our mission">
        <p className="max-w-[34ch] font-display text-[clamp(24px,3.2vw,34px)] leading-[1.3] text-brand-cream">
          {mission}
        </p>
      </Section>

      <Section title="What we do">
        <dl className="space-y-8">
          {whatWeDo.map((item) => (
            <div key={item.title}>
              <dt className="text-[19px] font-semibold text-white">{item.title}</dt>
              <dd className="mt-2 max-w-[60ch] text-[17px] leading-[27px] text-[#a9b6c6]">{item.body}</dd>
            </div>
          ))}
        </dl>
      </Section>

      {officers.length > 0 && (
        <Section title="Meet the e-board">
          <ul className="divide-y divide-white/[0.09]">
            {officers.map((officer) => (
              <li key={officer.name} className="flex flex-wrap items-center gap-x-4 gap-y-1 py-4 first:pt-0">
                <span className="text-[19px] font-semibold text-white">{officer.name}</span>
                <span className="text-[16px] text-[#a9b6c6]">{officer.role}</span>
                {officer.draft && <DraftTag />}
              </li>
            ))}
          </ul>
        </Section>
      )}

      {shownSponsors.length > 0 && (
        <Section title="Our sponsors">
          <ul className="space-y-6">
            {shownSponsors.map((sponsor) => (
              <li key={sponsor.name}>
                <div className="flex items-center gap-4 text-[19px] font-semibold text-white">
                  {sponsor.url ? (
                    <a href={sponsor.url} className="underline decoration-white/30 underline-offset-4 hover:decoration-white">
                      {sponsor.name}
                    </a>
                  ) : (
                    sponsor.name
                  )}
                  {sponsor.draft && <DraftTag />}
                </div>
                <p className="mt-2 text-[17px] text-[#a9b6c6]">{sponsor.blurb}</p>
              </li>
            ))}
          </ul>
        </Section>
      )}
    </PageShell>
  );
}
