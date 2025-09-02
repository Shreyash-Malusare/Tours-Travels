"use client";
import Image from "next/image";
import React, { useRef, useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface HeroProps {
    title: string;
    description: string;
    imageSrc: string;
}

export default function Hero({ title, description, imageSrc }: HeroProps) {
    const textRef = useRef<HTMLDivElement>(null);
    const imageRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (textRef.current && imageRef.current) {
            gsap.from(textRef.current, {
                scrollTrigger: {
                    trigger: textRef.current,
                    start: "top 80%",
                    toggleActions: "play none none none",
                },
                opacity: 0,
                y: 50,
                duration: 1,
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
                duration: 1,
                ease: "power3.out",
            });
        }
    }, []);

    return (
        <div className="px-6 md:px-6 lg:px-6 py-10 grid grid-cols-1 md:grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left Text */}
            <div
                ref={textRef}
                className="space-y-6 px-4 md:px-0 max-w-3xl mx-auto lg:mx-0"
            >
                <h2 className="text-xl sm:text-2xl font-semibold text-center lg:text-left">
                    {title}:
                </h2>
                <p className="text-base sm:text-2xl leading-none whitespace-pre-wrap">
                    {description}
                </p>
            </div>

            {/* Right Image */}
            <div
                ref={imageRef}
                className="relative w-full h-64 sm:h-80 md:h-96 lg:h-[400px] overflow-hidden rounded-l-full max-w-4xl mx-auto lg:mx-0"
            >
                <Image
                    src={imageSrc}
                    alt="Adventure_Image"
                    fill
                    className="object-cover rounded-l-full"
                    sizes="(max-width: 768px) 100vw, 50vw"
                    priority
                />
            </div>
        </div>
    );
}
