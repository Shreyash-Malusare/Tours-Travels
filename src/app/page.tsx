import Image from "next/image";
import Hero from "./components/Hero";
import Carousel from "./components/Carousel";
import HeroSection from "./components/HeroSection";
import AboutUs from "./components/AboutUs";
import OurAdventures from "./Sections/OurAdventures";
import OurGallery from "./Sections/Ourgallery";

export default function Home() {
  return (
    <main className="bg-[#1A1A1D] text-white">
      <HeroSection />
      <AboutUs />
      <OurAdventures />
      {/* <Hero /> */}
      {/* <Carousel /> */}
      <OurGallery />
    </main>
  );
}
