export const site = {
  name: "CodEducation",
  tagline: "Code, Collaborate, Discover",
  description:
    "A student-led coding community at FSU. Learn side by side, turn ideas into real projects, and grow your skills with a campus community that ships together.",
  groupMeUrl: "https://web.groupme.com/join_group/103829534/6EYQ6XnR",
  nextEvent: {
    label: "Date TBD",
    location: "Location TBD",
  },
  memberCount: 80,
};

export type ClubEvent = {
  title: string;
  /** With the UTC offset: -05:00 in winter, -04:00 during daylight saving. */
  start: string;
  end: string;
  place: string;
  signUpUrl?: string;
};

// The club has no fixed meeting day. Leave this null and the homepage says that
// events run all semester. Fill it in to announce one; it clears itself when the
// event ends. Example:
// { title: "Build night", start: "2027-01-20T18:00:00-05:00",
//   end: "2027-01-20T20:00:00-05:00", place: "Building and room" }
export const featuredEvent: ClubEvent | null = null;

export type Channel = { name: string; purpose: string; url: string | null };

// TODO: paste the real links. A channel with `url: null` is shown as
// "Link coming soon" instead of a dead link.
export const groupMe: Channel = {
  name: "GroupMe",
  purpose: "Event announcements and group chat",
  url: null,
};

export const channels: Channel[] = [
  groupMe,
  { name: "Discord", purpose: "Code help and project channels", url: null },
  { name: "Instagram", purpose: "Photos and announcements", url: null },
  { name: "Linktree", purpose: "Every link in one place", url: null },
  { name: "Flare", purpose: "Events around campus", url: null },
  { name: "FSU HQ", purpose: "Official club membership", url: null },
];

export const questions = [
  {
    q: "Do I need to know how to code?",
    a: "No. You can start your first language here, or get better at one you already use.",
  },
  {
    q: "When do you meet?",
    a: "At events, which run all semester. There's no fixed day or place, so join the GroupMe to hear about each one.",
  },
  {
    q: "How do I become a member?",
    a: "Join the club on FSU HQ, then join the GroupMe so you hear about events.",
  },
  {
    q: "What if I get stuck?",
    a: "Ask the person next to you. If they're stuck too, there's always the duck.",
  },
];

// These open homepage sections for now. As each page ships, change its href to
// /community, /events or /about, and add { label: "Blog", href: "/blog" }.
export const navLinks = [
  { label: "Community", href: "/#community" },
  { label: "Events", href: "/#events" },
  { label: "About", href: "/#about" },
];

// Goes straight to GroupMe once its URL is set above.
export const joinHref = groupMe.url ?? "/#join";
