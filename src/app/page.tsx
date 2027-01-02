import Album from "@/components/Album";
import PixelEdge from "@/components/PixelEdge";
import Hero from "@/components/hero/Hero";
import About from "@/components/home/About";
import DuckDebug from "@/components/home/DuckDebug";
import Join from "@/components/home/Join";
import EventSpotlight from "@/components/home/EventSpotlight";
import PixelPad from "@/components/home/PixelPad";
import Questions from "@/components/home/Questions";

export default function Home() {
  return (
    <main id="main" className="flex-1">
      <Hero />
      <About />
      <PixelEdge />
      <DuckDebug />
      <PixelEdge flip />
      <EventSpotlight />
      <PixelEdge fill="fill-ink" />
      <Album album="home" heading="It’s easier with other people." />
      <PixelEdge flip fill="fill-ink" />
      <PixelPad />
      <Questions />
      <Join />
    </main>
  );
}
