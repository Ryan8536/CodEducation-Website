import { questions } from "@/lib/site";

export default function Questions() {
  return (
    <section id="questions" className="border-t border-ink/12 py-[clamp(88px,11vw,160px)]">
      <div className="wrap">
        <h2 className="heading rise text-[clamp(44px,6.4vw,92px)]">Before you come</h2>
        <div className="mt-14 border-b border-ink/25">
          {questions.map(({ q, a }) => (
            <details key={q} name="questions" className="question group border-t border-ink/25">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-7 transition-colors hover:text-accent [&::-webkit-details-marker]:hidden">
                <h3 className="heading text-[clamp(26px,3.6vw,50px)]">{q}</h3>
                <span aria-hidden className="relative size-6 shrink-0">
                  <span className="absolute inset-x-0 top-1/2 h-0.5 -translate-y-1/2 bg-current" />
                  <span className="absolute inset-y-0 left-1/2 w-0.5 -translate-x-1/2 bg-current transition-transform duration-500 ease-out-expo group-open:scale-y-0" />
                </span>
              </summary>
              <p className="max-w-[52ch] pb-9 text-[19px] leading-[1.55] text-ink/80">{a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
