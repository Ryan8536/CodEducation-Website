export type ClubEvent = {
  title: string;
  /** Local start and end with the Tallahassee offset: -05:00 in winter, -04:00 from mid-March. */
  start: string;
  end: string;
  location: string;
  description: string;
  draft?: boolean;
};

// The Events page says "TBD" while this list is empty. To add an event, copy this shape:
//
//   {
//     title: "First general meeting",
//     start: "2027-01-14T17:30:00-05:00",
//     end: "2027-01-14T18:30:00-05:00",
//     location: "Innovation Hub",
//     description: "One sentence on what happens and what to bring.",
//   },
//
// Finished events drop off the page on their own.
export const events: ClubEvent[] = [];
