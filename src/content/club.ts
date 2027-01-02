import { site } from "@/lib/site";

// Everything the e-board is likely to edit lives in src/content.
// Items marked `draft: true` never reach the live site. Delete the flag to publish.

export const mission =
  "CodEducation is FSU’s largest technology-based student organization. We make coding open to all students through workshops, events, and community, so they can code, collaborate, and discover.";

export const whatWeDo = [
  {
    title: "Learn side by side",
    body: "Pick up programming alongside other students. You can start from zero, and asking questions is the point.",
  },
  {
    title: "Build real projects",
    body: "Take an idea from your major, your job or your group chat and turn it into something that runs.",
  },
  {
    title: "Meet people who build",
    body: "Find classmates to work with, compare notes with and show your first working program to.",
  },
];

export type Officer = { role: string; name: string; draft?: boolean };

export const eboard: Officer[] = [
  { role: "President", name: "Christopher Castro" },
  { role: "Vice President", name: "Elizabeth Bernadin" },
  { role: "Secretary", name: "Dasonn Bailey" },
  { role: "Programming Chair", name: "Ryan Elharrada" },
  { role: "Webmaster", name: "Chidera Innocent" },
  { role: "Event Coordinator", name: "Nicole Vidal" },
  { role: "Membership Chair", name: "Rod Bernavil" },
  { role: "Membership Chair", name: "Gargi Yogesh Deshmukh" },
];

export type Sponsor = { name: string; blurb: string; url?: string; draft?: boolean };

export const sponsors: Sponsor[] = [
  { name: "Ebe", blurb: "Needs the full name, a one-line description and a link.", draft: true },
];

export type Channel = { name: string; use: string; url?: string };

// A channel without a url is treated as a draft.
export const channels: Channel[] = [
  { name: "GroupMe", use: "Meeting reminders and quick questions", url: site.groupMeUrl },
  { name: "Discord", use: "Longer conversations and code help", url: "https://discord.gg/jHg3f2dCke" },
  { name: "Instagram", use: "Photos and announcements", url: "https://www.instagram.com/codeducationfsu/" },
  {
    name: "FSU HQ",
    use: "Join the official club roster",
    url: "https://hq.fsu.edu/feeds?type=club&type_id=35722&tab=about",
  },
  { name: "Flare", use: "Join our group in the Flare app", url: "https://flare-event.app.link/XO4zeKx0A3b" },
  { name: "Linktree", use: "All of our links in one place", url: "https://linktr.ee/codeducationfsu" },
];
