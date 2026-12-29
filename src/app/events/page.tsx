import type { Metadata } from "next";
import CodeCard, { tone, type Line } from "@/components/hero/CodeCard";
import DraftTag from "@/components/page/DraftTag";
import PageShell from "@/components/page/PageShell";
import Section from "@/components/page/Section";
import { events, type ClubEvent } from "@/content/events";
import { showDrafts } from "@/lib/drafts";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: `Events | ${site.name}`,
  description: `Meetings, workshops and socials from ${site.name} at FSU.`,
};

// Rebuild at most once an hour so finished events drop off without a deploy.
export const revalidate = 3600;

const card: Line[] = [
  [["for ", tone.kw], ["event "], ["in ", tone.kw], ["semester"], [":", tone.punct]],
  [["  bring"], ["(", tone.punct], ["a_friend", tone.value], [")", tone.punct]],
];

function format(iso: string, options: Intl.DateTimeFormatOptions) {
  return new Intl.DateTimeFormat("en-US", { timeZone: "America/New_York", ...options }).format(new Date(iso));
}

function calendarUrl(event: ClubEvent) {
  const stamp = (iso: string) => new Date(iso).toISOString().replace(/[-:]|\.\d{3}/g, "");
  const params = new URLSearchParams({
    action: "TEMPLATE",
    text: event.title,
    dates: `${stamp(event.start)}/${stamp(event.end)}`,
    location: event.location,
    details: event.description,
  });
  return `https://calendar.google.com/calendar/render?${params}`;
}

function upcomingEvents() {
  const now = Date.now();
  return events
    .filter((event) => (showDrafts || !event.draft) && Date.parse(event.end) > now)
    .sort((a, b) => Date.parse(a.start) - Date.parse(b.start));
}

export default function EventsPage() {
  const months = Map.groupBy(upcomingEvents(), (event) =>
    format(event.start, { month: "long", year: "numeric" }),
  );

  return (
    <PageShell
      title="What’s coming up"
      intro="Meetings and workshops are open to every FSU student. Come to one, or come to all of them."
      aside={
        <CodeCard
          label="PY"
          labelClassName="bg-brand-lavender text-ink-950"
          lines={card}
          className="w-[290px] rotate-[3deg]"
        />
      }
    >
      {months.size === 0 && (
        <Section title="Spring 2027">
          <p className="font-display text-[clamp(24px,3.2vw,34px)] leading-[1.3] text-brand-cream">Dates TBD</p>
          <p className="mt-3 max-w-[56ch] text-[17px] leading-[27px] text-[#a9b6c6]">
            We’re still planning the semester. Join the GroupMe to hear when dates are set.
          </p>
          <a
            href={site.groupMeUrl}
            className="mt-6 inline-flex h-[54px] items-center rounded-[10px] bg-brand-amber px-[26px] text-[15px] font-semibold text-ink-950 transition-colors hover:bg-[#f7c475]"
          >
            Join GroupMe
          </a>
        </Section>
      )}

      {[...months].map(([month, monthEvents]) => (
        <Section key={month} title={month}>
          <ul className="space-y-10">
            {monthEvents.map((event) => (
              <li key={event.start + event.title} className="flex gap-6">
                <time dateTime={event.start} className="w-14 shrink-0 text-center">
                  <span className="block text-[15px] text-[#a9b6c6]">{format(event.start, { weekday: "short" })}</span>
                  <span className="block font-display text-[40px] leading-[1.1] text-brand-amber">
                    {format(event.start, { day: "numeric" })}
                  </span>
                </time>
                <div>
                  <h3 className="flex flex-wrap items-center gap-3 text-[19px] font-semibold text-white">
                    {event.title}
                    {event.draft && <DraftTag />}
                  </h3>
                  <p className="mt-1 text-[16px] text-slate-200">
                    {format(event.start, { hour: "numeric", minute: "2-digit" })} to{" "}
                    {format(event.end, { hour: "numeric", minute: "2-digit" })}, {event.location}
                  </p>
                  <p className="mt-2 max-w-[60ch] text-[17px] leading-[27px] text-[#a9b6c6]">{event.description}</p>
                  <a
                    href={calendarUrl(event)}
                    className="mt-3 inline-block text-[15px] font-medium text-brand-sky underline underline-offset-4 hover:text-white"
                  >
                    Add to Google Calendar
                  </a>
                </div>
              </li>
            ))}
          </ul>
        </Section>
      ))}
    </PageShell>
  );
}
