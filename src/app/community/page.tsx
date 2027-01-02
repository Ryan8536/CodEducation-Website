import type { Metadata } from "next";
import CodeCard, { tone, type Line } from "@/components/hero/CodeCard";
import DraftTag from "@/components/page/DraftTag";
import PageShell from "@/components/page/PageShell";
import Section from "@/components/page/Section";
import { channels } from "@/content/club";
import { showDrafts } from "@/lib/drafts";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: `Community | ${site.name}`,
  description: `Join ${site.name} at FSU: group chat, Discord, Instagram and meeting details.`,
};

const card: Line[] = [
  [["$ ", tone.ok], ["join "], ["codeducation", tone.value]],
  [["> ", tone.muted], ["experience required: ", tone.punct], ["none"]],
  [["> ", tone.muted], ["✓ Welcome in", tone.ok]],
];

export default function CommunityPage() {
  const shown = channels.filter((channel) => showDrafts || channel.url);

  return (
    <PageShell
      title="Come build with us"
      intro="Join the GroupMe, then come to a meeting. That’s all it takes to get started."
      aside={
        <CodeCard
          label="SH"
          labelClassName="bg-[#2a492d] text-brand-mint"
          lines={card}
          lineNumbers={false}
          className="w-[290px] -rotate-[3deg]"
        />
      }
    >
      <Section title="Find us in person">
        <p className="font-display text-[clamp(24px,3.2vw,34px)] leading-[1.3] text-brand-cream">
          {site.nextEvent.label}
          <br />
          {site.nextEvent.location}
        </p>
        <a
          href={site.groupMeUrl}
          className="mt-8 inline-flex h-[54px] items-center rounded-[10px] bg-brand-amber px-[26px] text-[15px] font-semibold text-ink-950 transition-colors hover:bg-[#f7c475]"
        >
          Join GroupMe
        </a>
      </Section>

      <Section title="Find us online">
        <ul className="divide-y divide-white/[0.09]">
          {shown.map((channel) => (
            <li key={channel.name} className="grid gap-1 py-5 first:pt-0 sm:grid-cols-[180px_1fr] sm:items-center">
              {channel.url ? (
                <a
                  href={channel.url}
                  className="w-fit text-[19px] font-semibold text-white underline decoration-brand-amber/60 decoration-2 underline-offset-[6px] transition-colors hover:decoration-brand-amber"
                >
                  {channel.name}
                </a>
              ) : (
                <span className="flex items-center gap-3 text-[19px] font-semibold text-white">
                  {channel.name}
                  <DraftTag />
                </span>
              )}
              <span className="text-[17px] text-[#a9b6c6]">
                {channel.use}
                {!channel.url && " (link needed)"}
              </span>
            </li>
          ))}
        </ul>
      </Section>
    </PageShell>
  );
}
