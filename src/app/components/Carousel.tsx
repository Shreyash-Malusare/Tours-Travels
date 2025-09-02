"use client";
import React, { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { Draggable } from "gsap/Draggable";

gsap.registerPlugin(Draggable);

const images = [
    "/images/Gallery1.jpg",
    "/images/Gallery2.png",
    "/images/Gallery3.png",
    "/images/Gallery4.png",
    "/images/Gallery5.png",
    "/images/Gallery6.png",
];

const debounce = (func: Function, wait = 100) => {
    let timeout: NodeJS.Timeout;
    return (...args: any) => {
        clearTimeout(timeout);
        timeout = setTimeout(() => func(...args), wait);
    };
};

const Carousel: React.FC = () => {
    const ringRef = useRef<HTMLDivElement | null>(null);
    const draggerRef = useRef<HTMLDivElement | null>(null);
    const [resizeTick, setResizeTick] = useState(0); // to force re-run useEffect

    useEffect(() => {
        if (!ringRef.current || !draggerRef.current) return;

        const ring = ringRef.current;
        const dragger = draggerRef.current;

        let xPos = 1;

        const screenWidth = window.innerWidth;
        let transformOriginZ: number, zDistance: number;

        if (screenWidth <= 440) {
            transformOriginZ = 300;
            zDistance = -300;
        } else if (screenWidth <= 640) {
            transformOriginZ = 500;
            zDistance = -500;
        } else if (screenWidth < 1024) {
            transformOriginZ = 800;
            zDistance = -800;
        } else {
            transformOriginZ = 1200;
            zDistance = -1200;
        }

        const angleStep = 360 / images.length;
        const imgContainers = ring.querySelectorAll(".img");

        // clear any old tweens or transforms
        gsap.killTweensOf(imgContainers);
        gsap.set(ring, { clearProps: "rotationY" });

        gsap.timeline()
            .set(dragger, { opacity: 0 })
            .set(ring, { rotationY: 180 })
            .set(imgContainers, {
                rotateY: (i: number) => i * -angleStep,
                transformOrigin: `50% 50% ${transformOriginZ}px`,
                z: zDistance,
                backfaceVisibility: "hidden",
            })
            .from(imgContainers, {
                duration: 1.5,
                y: 200,
                opacity: 0,
                stagger: 0.1,
                ease: "expo",
            });

        Draggable.create(dragger, {
            onDragStart: (e) => {
                if ((e as TouchEvent).touches) {
                    const touch = (e as TouchEvent).touches[0];
                    (e as any).clientX = touch.clientX;
                }
                xPos = Math.round((e as any).clientX);
            },
            onDrag: (e) => {
                if ((e as TouchEvent).touches) {
                    const touch = (e as TouchEvent).touches[0];
                    (e as any).clientX = touch.clientX;
                }
                gsap.to(ring, {
                    rotationY: "-=" + ((Math.round((e as any).clientX) - xPos) % 360),
                });
                xPos = Math.round((e as any).clientX);
            },
            onDragEnd: () => {
                gsap.set(dragger, { x: 0, y: 0 });
            },
        });

        // Clean up Draggable instances on unmount
        return () => {
            gsap.killTweensOf(imgContainers);
            gsap.killTweensOf(ring);
        };
    }, [resizeTick]); // rerun on resizeTick change

    useEffect(() => {
        const handleResize = debounce(() => {
            setResizeTick((tick) => tick + 1);
        }, 150);

        window.addEventListener("resize", handleResize);

        return () => window.removeEventListener("resize", handleResize);
    }, []);

    return (
        <div className="w-full h-screen overflow-hidden bg-[#1A1A1D] relative select-none [transform-style:preserve-3d]">
            <div
                className="
          absolute top-1/2 left-1/2 select-none [transform-style:preserve-3d]
          w-[300px] max-w-[1200px] h-[250px] max-h-[800px]
          sm:w-[350px] sm:h-[300px]
          md:w-[850px] md:h-[500px]
          lg:w-[1200px] lg:h-[800px]"
                style={{
                    transform: "translate(-50%, -50%)",
                    perspective: "2000px",
                }}
            >
                <div
                    id="ring"
                    ref={ringRef}
                    className="w-full h-full select-none [transform-style:preserve-3d]"
                >
                    {images.map((src, i) => (
                        <div
                            key={i}
                            className="img absolute w-full h-full  overflow-hidden [transform-style:preserve-3d]"
                        >
                            <img
                                src={src}
                                alt={`carousel-img-${i}`}
                                className="object-cover absolute inset-0 w-full h-full"
                                draggable={false}
                                style={{ backfaceVisibility: "hidden" }}
                            />
                        </div>
                    ))}
                </div>
            </div>

            <div
                id="dragger"
                ref={draggerRef}
                className="absolute top-0 left-0 w-full h-full select-none [transform-style:preserve-3d]"
            />
        </div>
    );
};

export default Carousel;
