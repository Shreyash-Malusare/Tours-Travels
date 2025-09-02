"use client";

import React, { useRef, useEffect, useState } from 'react'
import { gsap } from 'gsap'

export default function HeroSection() {
    const headlineRef = useRef<HTMLHeadingElement>(null)
    const [menuOpen, setMenuOpen] = useState(false)
    const [arrowHover, setArrowHover] = useState(false)
    const [tripsOpen, setTripsOpen] = useState(false) // submenu toggle

    useEffect(() => {
        gsap.from(headlineRef.current, {
            opacity: 0,
            y: 30,
            duration: 1,
            delay: 0.3,
            ease: 'power3.out'
        })
    }, [])

    return (
        <section className="relative w-full h-screen overflow-hidden bg-black">
            {/* Background Image */}
            <img
                src="/images/HeroSection.jpg"
                alt="Desert"
                className="absolute inset-0 w-full h-full object-cover filter blur-[3px] brightness-75"
            />

            {/* Dark top gradient overlay */}
            <div className="absolute top-0 left-0 w-full h-48 bg-gradient-to-b from-black/80 to-transparent pointer-events-none z-10" />

            {/* Logo */}
            <img src="/images/logo.png" alt="Logo" className="absolute top-3 left-6 md:top-6 md:left-10 w-15 h-15 md:h-20 md:w-20 z-20" />

            {/* Hamburger Button */}
            <button
                className={`top-8 right-8 z-40 flex flex-col items-end gap-[6px] w-7 h-6 ${menuOpen ? 'fixed' : 'absolute'}`}
                onClick={() => {
                    // Close trips submenu if closing main menu
                    if (menuOpen) setTripsOpen(false)
                    setMenuOpen(!menuOpen)
                }}
                aria-label="Toggle main menu"
            >
                <span className="block w-6 h-[2px] bg-white"></span>
                <span className="block w-6 h-[2px] bg-white"></span>
                <span className="block w-6 h-[2px] bg-white"></span>
            </button>

            {/* Headline */}
            <h1
                ref={headlineRef}
                className="relative top-[320px] z-10 font-serif text-[60px] ml-7 drop-shadow-lg md:text-[110px] lg:text-[140px] lg:top-[280px] xl:text-[180px] leading-none opacity-80"
            >
                Adventure<br />Beyond Limits
            </h1>

            {/* Get in Touch Button */}
            <div className="flex justify-center sm:justify-center">
                <button
                    className="absolute top-[250px] md:top-[250px] md:right-20 transform -translate-y-1/2 z-10 bg-[#413F44] border border-white py-2 px-7 text-lg text-white flex items-center gap-4 hover:bg-white hover:text-black transition-all duration-300 group"
                    onMouseEnter={() => setArrowHover(true)}
                    onMouseLeave={() => setArrowHover(false)}
                >
                    <span>GET IN TOUCH</span>
                    <span className="block h-6 w-px bg-white opacity-50 group-hover:bg-black transition-colors duration-300"></span>
                    <span
                        className={`transition-transform duration-500 ease-in-out ${arrowHover ? 'rotate-[-40deg]' : 'rotate-0'}`}
                    >
                        <svg
                            width="28"
                            height="18"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                        >
                            <path d="M3 9h20m0 0L13 3m10 6l-10 6" />
                        </svg>
                    </span>
                </button>
            </div>

            {/* Chat Icon */}
            <button className="absolute bottom-8 left-8 border-4 bg-opacity-20 rounded-full p-3 hover:bg-opacity-40 transition z-20">
                <img src="/images/message.png" alt="Chat Icon" className="w-7 h-7" />
            </button>

            {/* Fading Navigation Overlay */}
            <nav
                className={`
        fixed top-0 right-0 h-full w-full md:w-[100%] bg-[#1A1A1D] z-30 flex flex-col 
        transition-opacity duration-500 ease-in-out
        ${menuOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"}
    `}
                style={{ boxShadow: menuOpen ? "0 0 0 100vw rgba(0,0,0,0.7)" : "" }}
            >
                <ul className="flex flex-col justify-center items-start h-full pl-8 sm:pl-12 md:pl-16 pt-20 gap-4 sm:gap-6 md:gap-8">
                    <li className="text-white font-serif tracking-wider cursor-pointer select-none py-1 sm:py-2 text-2xl sm:text-3xl md:text-5xl">
                        HOME
                    </li>
                    <li className="text-white font-serif tracking-wider cursor-pointer select-none py-1 sm:py-2 text-2xl sm:text-3xl md:text-5xl">
                        ABOUT
                    </li>

                    {/* TRIPS with animated arrow and submenu */}
                    <li
                        className="relative flex items-center text-white font-serif tracking-wider cursor-pointer select-none py-1 sm:py-2 text-2xl sm:text-3xl md:text-5xl"
                        onClick={() => setTripsOpen(!tripsOpen)}
                    >
                        <span>TRIPS</span>
                        {/* Animated arrow */}
                        <span
                            className={`ml-3 flex items-center transition-all duration-300 ease-in-out ${tripsOpen ? "w-24 sm:w-28" : "w-5 sm:w-7"
                                }`}
                            style={{ height: "1.5px" }}
                        >
                            <span className="bg-white block w-[7px] sm:w-full md:w-full h-[2px] rounded transition-all duration-300"></span>
                            <svg
                                className={`-ml-[18px] sm:-ml-[22px] transition-transform duration-300 ${tripsOpen ? "translate-x-1" : ""
                                    }`}
                                width="28"
                                height="18"
                                fill="none"
                                stroke="white"
                                strokeWidth="2"
                            >
                                <path d="M3 9h18m0 0-7-6m7 6-7 6" />
                            </svg>
                        </span>

                        {/* Submenu: fades in next to arrow */}
                        <div
                            className={`absolute left-[80px] sm:left-full md:left-full top-1/2 -translate-y-1/2 ml-6 sm:ml-8 
          bg-[#29292e] rounded-xl shadow-xl py-5 px-8 min-w-[180px] sm:min-w-[220px] flex flex-col gap-4 sm:gap-6 text-white font-serif
          transition-opacity duration-300 ${tripsOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
                                }`}
                            style={{ zIndex: 50 }}
                        >
                            {/* Submenu items */}
                            <div className="flex items-center justify-between w-full hover:text-gray-300 cursor-pointer text-lg sm:text-xl">
                                SKIING <span className="text-xl sm:text-xl">{">"}</span>
                            </div>
                            <div className="flex items-center justify-between w-full hover:text-gray-300 cursor-pointer text-lg sm:text-xl">
                                CYCLING <span className="text-xl sm:text-xl">{">"}</span>
                            </div>
                            <div className="flex items-center justify-between w-full hover:text-gray-300 cursor-pointer text-lg sm:text-xl">
                                SUV <span className="text-xl sm:text-xl">{">"}</span>
                            </div>
                        </div>
                    </li>

                    <li className="text-white font-serif tracking-wider cursor-pointer select-none py-1 sm:py-2 text-2xl sm:text-3xl md:text-5xl">
                        BLOG
                    </li>
                    <li className="text-white font-serif tracking-wider cursor-pointer select-none py-1 sm:py-2 text-2xl sm:text-3xl md:text-5xl">
                        CONTACT US
                    </li>
                </ul>
            </nav>

        </section>
    )
}       
