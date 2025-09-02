"use client";
import React, { useRef, useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import AdventureCard from "../components/AdventureCard";
import { adventures } from "../data/adventures";

gsap.registerPlugin(ScrollTrigger);

export default function OurAdventures() {
    const containerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (containerRef.current) {
            const elements = containerRef.current.querySelectorAll(".animate-item");
            elements.forEach((el) => {
                gsap.from(el, {
                    scrollTrigger: {
                        trigger: el,
                        start: "top 80%",
                        toggleActions: "play none none none",
                    },
                    opacity: 0,
                    y: 50,
                    duration: 1,
                    ease: "power3.out",
                });
            });
        }
    }, []);

    return (
        <section
            ref={containerRef}
            className="bg-[#1A1A1D] text-[#F7F5EF] px-6 md:px-12 lg:px-24 py-16 font-poppins"
        >
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-center lg:text-left animate-item">
                Our Adventures
            </h1>
            <div>
                {adventures.map((adventure, idx) => (
                    <div key={idx}>
                        <AdventureCard {...adventure} />
                    </div>
                ))}
            </div>
        </section>
    );
}
