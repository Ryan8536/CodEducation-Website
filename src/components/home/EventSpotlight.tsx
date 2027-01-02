"use client";

import { channels, featuredEvent, joinHref, site, type ClubEvent } from "@/lib/site";
import Countdown from "./Countdown";
import HubScene from "./HubScene";
import { useNow } from "./useNow";

const seconds = (iso: string) => Date.parse(iso) / 1000;

const format = (iso: string, options: Intl.DateTimeFormatOptions) =>
  new Intl.DateTimeFormat("en-US", { timeZone: "America/New_York", ...options })
    .format(new Date(iso))
    .replace(/\u202f/g, " ");

function calendarUrl({ title, start, end, place }: ClubEvent) {
  const stamp = (iso: string) => new Date(iso).toISOString().replace(/[-:]|\.\d{3}/g, "");
  const params = new URLSearchParams({
    action: "TEMPLATE",
    text: `${site.name}: ${title}`,
    dates: `${stamp(start)}/${stamp(end)}`,
    location: place,
  });
  return `https://calendar.google.com/calendar/render?${params}`;
}

const BUTTON =
  "flex h-14 items-center bg-accent px-8 text-[17px] font-medium text-surface transition-colors hover:bg-ink";
const BIG = "heading text-[clamp(54px,10.4vw,150px)]";

function Announced({ event, now }: { event: ClubEvent; now: number | null }) {
  return (
    <>
      <h2 className="heading rise text-[clamp(30px,3.6vw,50px)]">{event.title}</h2>
      <p className={`${BIG} mt-4 flex flex-wrap items-baseline justify-between gap-x-10 whitespace-nowrap`}>
        <span className="rise">{format(event.start, { weekday: "short", month: "short", day: "numeric" })}</span>
        <span className="rise text-accent">
          {format(event.start, { hour: "numeric", minute: "2-digit" })}
        </span>
      </p>
      <div className="mt-8 flex flex-wrap items-end justify-between gap-x-14 gap-y-8 border-t border-ink/30 pt-7">
        <div>
          <p className="heading text-[clamp(26px,3vw,42px)]">{event.place}</p>
          <div className="mt-6 flex flex-wrap items-center gap-x-8 gap-y-4 text-[17px]">
            <a href={event.signUpUrl ?? joinHref} className={BUTTON}>
              {event.signUpUrl ? "Sign up" : "Join GroupMe"}
            </a>
            <a
              href={calendarUrl(event)}
              target="_blank"
              rel="noreferrer"
              className="link-wipe py-1"
            >
              Add to calendar
            </a>
          </div>
        </div>
        <Countdown now={now} startsAt={seconds(event.start)} />
      </div>
    </>
  );
}

function AllSemester() {
  const socials = channels.filter(({ name }) => name === "Instagram" || name === "Discord");

  return (
    <>
      <h2 className={BIG}>
        <span className="rise block">Events all</span>
        <span className="rise block text-accent">semester.</span>
      </h2>
      <div className="mt-10 grid gap-x-16 gap-y-8 border-t border-ink/30 pt-8 md:grid-cols-[1fr_auto] md:items-end">
        <p className="max-w-[44ch] text-[19px] leading-[1.5] text-ink/85 sm:text-[22px]">
          We don&rsquo;t have a fixed meeting day. We meet at events, and we announce each one on
          GroupMe and our socials. Join {site.memberCount}+ members to hear about the next one.
        </p>
        <div className="flex flex-wrap items-center gap-x-8 gap-y-4 text-[17px]">
          <a href={joinHref} className={BUTTON}>
            Join GroupMe
          </a>
          {socials.map(({ name, url }) => (
            <a key={name} href={url ?? "/#join"} className="link-wipe py-1">
              {name}
            </a>
          ))}
        </div>
      </div>
    </>
  );
}

export default function EventSpotlight({ event = featuredEvent }: { event?: ClubEvent | null }) {
  const now = useNow();
  const current = event && (now === null || now < seconds(event.end)) ? event : null;
  const sign = current
    ? format(current.start, { month: "short", day: "numeric", hour: "numeric", minute: "2-digit" }).replace(",", "")
    : "All semester";

  return (
    <section id="events" className="overflow-hidden pt-[clamp(64px,7vw,110px)] pb-12">
      <div className="wrap relative z-10">
        {current ? <Announced event={current} now={now} /> : <AllSemester />}
      </div>
      <HubScene sign={sign} />
    </section>
  );
}
