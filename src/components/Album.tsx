import Image from "next/image";
import type { ReactNode } from "react";
import Draggable from "@/components/hero/Draggable";
import { getPhotos } from "@/lib/album";
import { scenes } from "./home/DuckScenes";

const WIDE = "md:col-span-7";
const MEDIUM = "md:col-span-5 md:mt-16";
const SMALL = "md:col-span-4";
const TILTS = ["md:-rotate-2", "md:rotate-[2deg]", "md:rotate-1", "md:-rotate-[1.5deg]", "md:rotate-[2.5deg]"];

/** Splits any number of prints into rows of two and three, so none is left alone. */
function layout(count: number) {
  if (count === 1) return ["md:col-span-8 md:col-start-3"];
  const pairs = [0, 2, 1][count % 3];
  const spots: string[] = [];
  for (let i = 0; i < pairs; i++) spots.push(...(i % 2 ? [MEDIUM, WIDE] : [WIDE, MEDIUM]));
  while (spots.length < count) spots.push(SMALL, `${SMALL} md:mt-10`, SMALL);
  return spots;
}

/** Photo wall for one album folder. Shared by Home and About. */
export default function Album({ album, heading }: { album: "home" | "about"; heading: string }) {
  const photos = getPhotos(album);
  const prints: { key: string; caption: string | null; art: ReactNode }[] =
    photos.length > 0
      ? photos.map(({ src, alt, caption }) => ({
          key: src,
          caption,
          art: (
            <Image
              src={src}
              alt={alt}
              width={1200}
              height={900}
              sizes="(min-width: 768px) 55vw, 82vw"
              className="block aspect-[4/3] w-full object-cover"
            />
          ),
        }))
      : scenes.map((scene) => ({ key: scene.caption, ...scene }));
  const spots = layout(prints.length);

  return (
    <section id="community" className="overflow-hidden bg-ink text-surface">
      <div className="wrap py-[clamp(64px,8vw,120px)]">
        <h2 className="heading max-w-[14ch] text-[clamp(44px,6.4vw,92px)]">
          {heading}
        </h2>

        <ul className="-mx-[clamp(20px,4vw,48px)] mt-14 flex snap-x snap-mandatory scroll-px-5 gap-4 overflow-x-auto px-[clamp(20px,4vw,48px)] pb-4 md:mx-0 md:mt-20 md:grid md:grid-cols-12 md:items-start md:gap-x-6 md:gap-y-12 md:overflow-visible md:px-0">
          {prints.map(({ key, caption, art }, i) => (
            <li
              key={key}
              className={`w-[82vw] shrink-0 snap-start md:w-auto ${spots[i]} ${TILTS[i % TILTS.length]}`}
            >
              <Draggable className="relative">
                <figure className="bg-surface p-3 text-ink md:p-4">
                  {art}
                  {caption && (
                    <figcaption className="pt-3 text-[16px] md:pt-4 md:text-[18px]">
                      {caption}
                    </figcaption>
                  )}
                </figure>
              </Draggable>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
