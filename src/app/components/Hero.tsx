"use client";
import Image from "next/image";

export default function Hero() {
    return (
        <section className="bg-black text-white px-6 md:px-12 lg:px-24 py-12 gap-8 h-auto">
            {/* Top Heading */}
            <h1 className="py-10 text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-center lg:text-left">
                Where Would You Like to Go?
            </h1>

            {/* Grid Content with 1 col mobile → 2 col laptop */}
            <div className="grid grid-cols-1 md:grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                {/* Left Text */}
                <div className="space-y-6 px-4 md:px-0 max-w-3xl mx-auto lg:mx-0">
                    <h2 className="text-xl sm:text-2xl font-semibold text-center lg:text-left">
                        Romania – Into the Wild Carpathians
                    </h2>
                    <p className="text-base sm:text-2xl leading-none text-wrap">
                        Step into a land where time slows down and myths come alive—Romania’s
                        Carpathian wilderness is a road trip like no other. Navigate through untouched
                        mountain passes, dense pine forests, and cobblestone villages that echo with
                        medieval charm. Step into a land where time slows down and myths come alive—Romania’s
                        Carpathian wilderness is a road trip like no other. Navigate through untouched
                        mountain passes, dense pine forests, and cobblestone villages that echo with
                        medieval charm. Step into a land where time slows down and myths come alive—Romania’s
                        Carpathian wilderness is a road trip like no other. Navigate through untouched
                        mountain passes, dense pine forests, and cobblestone villages that echo with
                        medieval charm.
                    </p>
                    {/* Button wrapper to center */}
                    <div className="flex justify-center">
                        <button className="bg-black text-white border-2 border-white px-6 py-3 rounded-full shadow-md hover:bg-white hover:text-black transition">
                            View more
                        </button>
                    </div>
                </div>

                {/* Right Image */}
                <div className="relative w-full h-64 sm:h-80 md:h-96 lg:h-full overflow-hidden rounded-l-full max-w-4xl mx-auto lg:mx-0">
                    <Image
                        src="/images/A1.jpeg"
                        alt="image"
                        fill
                        className="object-cover rounded-l-full"
                        sizes="(max-width: 768px) 100vw, 50vw"
                        priority
                    />
                </div>
            </div>
        </section>
    );
}
