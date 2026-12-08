import { MusicToggle } from "@/components/layout/MusicToggle";
import { Opening } from "@/components/layout/Opening";
import { SectionNav } from "@/components/layout/SectionNav";
import { Celebration } from "@/components/sections/Celebration";
import { Finale } from "@/components/sections/Finale";
import { Gallery } from "@/components/sections/Gallery";
import { Hero } from "@/components/sections/Hero";
import { Journey } from "@/components/sections/Journey";
import { WeddingRasams } from "@/components/sections/WeddingRasams";
import { OurPromise } from "@/components/sections/OurPromise";
import { Together } from "@/components/sections/Together";
import { WishesWall } from "@/components/sections/WishesWall";

export default function AnniversaryPage() {
  return (
    <>
      <Opening />
      <SectionNav />
      <main>
        <Hero />
        <Journey />
        <WeddingRasams />
        <Gallery />
        <Together />
        <Celebration />
        <OurPromise />
        <WishesWall />
        <Finale />
      </main>
      <MusicToggle />
    </>
  );
}
