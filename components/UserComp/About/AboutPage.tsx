"use client";

import AboutHero from "./AboutHero";
import AboutWhoWeAre from "./AboutWhoWeAre";
import AboutVisionMission from "./AboutVisionMission";
import AboutStats from "./AboutStats";
import AboutWhatWeOffer from "./AboutWhatWeOffer";

export default function AboutPage() {
  return (
    <div className="w-full bg-[#F7F8FC] min-h-screen text-[#101C49] font-sans">
      {/* 1. Hero Section */}
      <AboutHero />

      {/* 2. Main Content Container */}
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-16 py-12 sm:py-16 space-y-12 sm:space-y-16">
        {/* Who We Are Section with Breadcrumb & Team Photo */}
        <AboutWhoWeAre />

        {/* Vision & Mission Side-by-Side Cards */}
        <AboutVisionMission />

        {/* 4-Item Statistics Banner */}
        <AboutStats />

        {/* What We Offer 4 Pillars Grid */}
        <AboutWhatWeOffer />
      </div>
    </div>
  );
}
