import { channels } from "@/lib/site";

function Arrow() {
  return (
    <svg
      aria-hidden
      viewBox="0 0 24 24"
      className="size-7 transition-transform duration-500 ease-out-expo group-hover:translate-x-1 group-hover:-translate-y-1"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
    >
      <path d="M6 18 18 6M8 6h10v10" />
    </svg>
  );
}

const ROW = "grid grid-cols-[1fr_auto] items-center gap-x-6 gap-y-1 py-6 sm:grid-cols-[1fr_1.2fr_auto]";
const NAME = "heading text-[clamp(28px,3.2vw,44px)]";
const NOTE = "order-last col-span-2 text-ink/75 sm:order-none sm:col-span-1";

export default function Join() {
  return (
    <section id="join" className="border-t border-ink/12 py-[clamp(88px,11vw,160px)]">
      <div className="wrap">
        <div className="grid gap-x-16 gap-y-12 lg:grid-cols-[5fr_7fr]">
          <h2 className="heading rise text-[clamp(44px,6.4vw,92px)] lg:sticky lg:top-32 lg:self-start">
            Come build with us.
          </h2>
          <ul className="border-b border-ink/25">
            {channels.map(({ name, purpose, url }) => (
              <li key={name} className="border-t border-ink/25">
                {url ? (
                  <a
                    href={url}
                    target="_blank"
                    rel="noreferrer"
                    className={`group transition-colors hover:text-accent ${ROW}`}
                  >
                    <span className={NAME}>{name}</span>
                    <span className={NOTE}>{purpose}</span>
                    <Arrow />
                  </a>
                ) : (
                  <div className={ROW}>
                    <span className={NAME}>{name}</span>
                    <span className={NOTE}>{purpose}</span>
                    <span className="text-[15px] text-ink/60">Link coming soon</span>
                  </div>
                )}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
