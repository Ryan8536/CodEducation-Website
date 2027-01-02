import { tone, type Line } from "@/components/hero/CodeCard";

export type Block = { p: string } | { h: string } | { label: string; code: Line[] };

export type Post = {
  slug: string;
  title: string;
  summary: string;
  date: string;
  author: string;
  body: Block[];
  draft?: boolean;
};

// Newest first.
export const posts: Post[] = [
  {
    slug: "your-first-python-program",
    title: "Your first Python program, line by line",
    summary: "Four lines that ask a question, do some math and answer you back.",
    date: "2026-12-29",
    author: "CodEducation",
    body: [
      {
        p: "You don’t need to install anything to try this. Search for an online Python editor, open one, and type these four lines.",
      },
      {
        label: "PY",
        code: [
          [["name = "], ["input", tone.kw], ["(", tone.punct], ['"Your name? "', tone.value], [")", tone.punct]],
          [["hours = "], ["int", tone.kw], ["(", tone.punct], ["input", tone.kw], ["(", tone.punct], ['"Study hours a day? "', tone.value], ["))", tone.punct]],
          [["week = hours * "], ["7", tone.value]],
          [["print", tone.kw], ["(", tone.punct], ["name, "], ['"studies"', tone.value], [", week, "], ['"hours a week"', tone.value], [")", tone.punct]],
        ],
      },
      { h: "What each line does" },
      {
        p: "Line 1 asks a question and waits. Whatever you type gets stored under the label name, so the program can use it later. That label is called a variable.",
      },
      {
        p: "Line 2 does the same thing with one extra step. Typed answers always arrive as text, and you can’t do arithmetic on text the way you’d expect. Wrapping the answer in int turns it into a whole number.",
      },
      {
        p: "Line 3 does the math and saves the result as week. Line 4 prints everything in one sentence.",
      },
      { h: "Now break it" },
      {
        p: "Run it again and answer the second question with the word three. You’ll get a ValueError, because Python can’t turn that word into a number. Read the last line of the error first: it usually names the problem.",
      },
      {
        p: "Then change something. Work out hours per semester, or ask a third question. Changing a program that already works is one of the quickest ways to learn how it works.",
      },
    ],
  },
];
