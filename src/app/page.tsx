import Image from "next/image";
import Hero from "./components/Hero";
import Carousel from "./components/Carousel";

export default function Home() {
  return (
    <main className="bg-black text-white">
      <Hero />
      <Carousel />
    </main>
  );
}
