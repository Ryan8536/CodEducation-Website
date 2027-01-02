import type { Metadata } from "next";
import Link from "next/link";
import PageShell from "@/components/page/PageShell";
import { formatPostDate, visiblePosts } from "@/lib/posts";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: `Blog | ${site.name}`,
  description: `Beginner-friendly coding posts from ${site.name} at FSU.`,
};

export default function BlogPage() {
  return (
    <PageShell title="Notes from the club" intro="Short, beginner-friendly posts you can follow along with.">
      <ul>
        {visiblePosts.map((post) => (
          <li key={post.slug} className="grid gap-3 border-t border-white/[0.09] py-10 lg:grid-cols-[280px_1fr] lg:gap-12">
            <time dateTime={post.date} className="text-[16px] text-[#a9b6c6] lg:pt-2">
              {formatPostDate(post.date)}
            </time>
            <div>
              <h2 className="font-display text-[28px] leading-[1.2] text-white">
                <Link
                  href={`/blog/${post.slug}`}
                  className="underline decoration-transparent underline-offset-[6px] transition-colors hover:decoration-brand-amber"
                >
                  {post.title}
                </Link>
              </h2>
              <p className="mt-3 max-w-[60ch] text-[17px] leading-[27px] text-[#a9b6c6]">{post.summary}</p>
            </div>
          </li>
        ))}
      </ul>
    </PageShell>
  );
}
