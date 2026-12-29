/** Marks content that the live site leaves out. See src/lib/drafts.ts. */
export default function DraftTag() {
  return (
    <span className="rounded-md bg-brand-lavender px-2 py-1 text-[12px] leading-none font-semibold text-ink-950">
      Draft
    </span>
  );
}
