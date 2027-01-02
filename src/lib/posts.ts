import { posts } from "@/content/posts";
import { showDrafts } from "./drafts";

export const visiblePosts = posts.filter((post) => showDrafts || !post.draft);

export function formatPostDate(date: string) {
  return new Intl.DateTimeFormat("en-US", { dateStyle: "long", timeZone: "UTC" }).format(new Date(date));
}
