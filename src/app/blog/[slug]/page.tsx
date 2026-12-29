import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import CodeCard from "@/components/hero/CodeCard";
import PageShell from "@/components/page/PageShell";
import { formatPostDate, visiblePosts } from "@/lib/posts";
import { site } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return visiblePosts.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = visiblePosts.find((item) => item.slug === slug);
  return post ? { title: `${post.title} | ${site.name}`, description: post.summary } : {};
}

export default async function PostPage({ params }: Props) {
  const { slug } = await params;
  const post = visiblePosts.find((item) => item.slug === slug);
  if (!post) notFound();

  return (
    <PageShell title={post.title} intro={post.summary}>
      <article className="max-w-[680px] space-y-6 border-t border-white/[0.09] pt-8 text-[18px] leading-[30px] text-slate-300">
        <p className="text-[16px] text-[#a9b6c6]">
          {post.author}, <time dateTime={post.date}>{formatPostDate(post.date)}</time>
        </p>
        {post.body.map((block, i) => {
          if ("h" in block) {
            return (
              <h2 key={i} className="pt-4 font-display text-[26px] text-white">
                {block.h}
              </h2>
            );
          }
          if ("code" in block) {
            return (
              <div key={i} className="overflow-x-auto rounded-[14px]">
                <CodeCard
                  label={block.label}
                  labelClassName="bg-brand-sky text-ink-950"
                  lines={block.code}
                  className="w-full min-w-[430px]"
                />
              </div>
            );
          }
          return <p key={i}>{block.p}</p>;
        })}
        <p className="pt-6">
          <Link href="/blog" className="font-medium text-brand-sky underline underline-offset-4 hover:text-white">
            Back to all posts
          </Link>
        </p>
      </article>
    </PageShell>
  );
}
