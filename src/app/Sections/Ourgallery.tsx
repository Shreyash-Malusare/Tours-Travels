"use client";
import React, { useRef, useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Carousel from "../components/Carousel";

gsap.registerPlugin(ScrollTrigger);

export default function OurGallery() {
    const sectionRef = useRef<HTMLElement>(null);
    // const carouselRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (sectionRef.current) {
            gsap.from(sectionRef.current, {
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: "top 80%",
                    toggleActions: "play none none none",
                },
                opacity: 0,
                y: 50,
                duration: 1,
                ease: "power3.out",
            });
        }
    }, []);

    return (
        <>
            <section
                ref={sectionRef}
                className="bg-[#1A1A1D] text-[#F7F5EF] px-6 md:px-12 lg:px-24 py-16 font-"
            >
                <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-center lg:text-left">
                    Our Gallery
                </h1>
            </section>
            <div >
                <Carousel />
            </div>
        </>
    );
}
