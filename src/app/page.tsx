"use client";

import Navbar from "@/components/Navbar";
import SpatialCorridor from "@/components/SpatialCorridor";
import Hero from "@/components/Hero";
import SelectedWork from "@/components/SelectedWork";
import AircraftChapter from "@/components/AircraftChapter";
import ResearchChapter from "@/components/ResearchChapter";
import JourneyChapter from "@/components/JourneyChapter";
import BeyondChapter from "@/components/BeyondChapter";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <SpatialCorridor>
          <Hero />
          <SelectedWork />
          <AircraftChapter />
          <ResearchChapter />
          <JourneyChapter />
          <BeyondChapter />
        </SpatialCorridor>
      </main>
    </>
  );
}
