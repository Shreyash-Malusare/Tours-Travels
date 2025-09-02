"use client";
import Image from "next/image";
import React, { useRef, useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function AboutUs() {
    const textRef = useRef<HTMLDivElement>(null);
    const imageRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (textRef.current && imageRef.current) {
            gsap.from(textRef.current, {
                scrollTrigger: {
                    trigger: textRef.current,
                    start: "top 80%", // when top of text hits 80% of viewport height
                    toggleActions: "play none none none",
                },
                opacity: 0,
                y: 50,
                duration: 3,
                ease: "power3.out",
            });
            gsap.from(imageRef.current, {
                scrollTrigger: {
                    trigger: imageRef.current,
                    start: "top 80%",
                    toggleActions: "play none none none",
                },
                opacity: 0,
                y: 50,
                duration: 3,
                ease: "power3.out",
            });
        }
    }, []);

    return (
        <section
            className="bg-[#1A1A1D] text-[#F7F5EF] px-6 md:px-12 lg:px-24 py-20 min-h-[80vh] h-screen flex items-center font-poppins"
        >
            <div className="w-full grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
                {/* Left: Heading and Text */}
                <div ref={textRef} className="max-w-xl mx-auto lg:mx-0">
                    <h1 className="text-4xl md:text-6xl font-semibold mb-6 text-left">
                        About Us
                    </h1>
                    <p className="text-base md:text-2xl leading-none text-wrap">
                        <span className="font-bold">Kiran Goradia Adventures</span> is the brain child of{" "}
                        <span className="italic">Kiran Goradia</span>, a travel enthusiast who after skiing, cycling and driving in India and abroad,
                        felt that others too should experience what he has been doing since 1980. Our company is all about out of box Adventure Programs, which are personally researched and all aspects of safety entertainment and luxury well looked into.
                    </p>
                </div>

                {/* Right: Image */}
                <div
                    ref={imageRef}
                    className="flex justify-center lg:justify-end"
                >
                    <div className="relative w-[350px] h-[270px] md:w-[390px] md:h-[285px] lg:w-[600px] lg:h-[500px] rounded-2xl overflow-hidden">
                        <Image
                            src="/images/AboutUs.jpg"
                            alt="Kiran Goradia Adventures"
                            fill
                            className="object-cover rounded-2xl"
                            sizes="(max-width: 768px) 100vw, 350px"
                            priority
                        />
                    </div>
                </div>
            </div>
        </section>
    );
}
