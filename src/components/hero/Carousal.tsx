"use client";
import * as React from "react";
import Autoplay from "embla-carousel-autoplay";
import Fade from "embla-carousel-fade";
import { motion } from "framer-motion";

import { CardContent } from "@/components/ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import Image from "next/image";
import Link from "next/link";

// Images array (import from external file for scalability)
const images = [
  { src: "/images/carousal/c1.png" },
  { src: "/images/carousal/c2.png" },
  { src: "/images/carousal/c1.png" },
  { src: "/images/carousal/c2.png" },
  { src: "/images/carousal/c1.png" },
];

function Carousal() {
  const autoplayRef = React.useRef(
    Autoplay({ delay: 2000, stopOnInteraction: true })
  );
  const fadeRef = React.useRef(Fade());

  // Custom classes for responsiveness
  // Mobile: h-1/2 (50vh), Desktop: h-screen
  const containerClass = "relative w-full h-1/2 md:h-screen overflow-hidden";

  return (
    <div className={containerClass}>
      <Carousel
        plugins={[autoplayRef.current, fadeRef.current]}
        className="w-screen h-full"
        onMouseEnter={autoplayRef.current.stop}
        onMouseLeave={autoplayRef.current.reset}
      >
        <CarouselContent>
          {images.map((img, i) => (
            <CarouselItem key={i} className="w-full h-full">
              <div className="relative w-full h-full min-h-[300px]  md:min-h-screen">
                <Image
                  src={img.src}
                  alt={`Carousel image ${i + 1}`}
                  fill
                  sizes="(max-width: 768px) 100vw, 100vw"
                  className="object-cover"
                  priority={i === 0}
                />
                <div className="absolute inset-0 flex flex-col items-start justify-center text-center bg-black/30">
                  <div className="w-[50%] ml-16">
                    <motion.h1
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 1, delay: 1 }}
                      className="text-xl md:text-6xl text-start montserrat-bold text-sky-100 drop-shadow-lg mb-2"
                    >
                      New Arrivals
                    </motion.h1>
                    <motion.p
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 1, delay: 0 }}
                      className="text-base text-start md:text-2xl text-sky-200 drop-shadow-md montserrat"
                    >
                      Grab before it is gone
                    </motion.p>

                    {/* button */}
                    <motion.div
                     initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 1, delay: 0 }}
                     className="text-start mt-3">
                       <Link href={"#"}>
                      <button
                        className="px-6 py-3
                        rounded-2xl 
                        bg-rose-500 text-white font-semibold 
                        shadow-md 
                        transition-all duration-300 
                        hover:scale-105 hover:bg-rose-600 hover:shadow-lg 
                        active:scale-95
                        focus:outline-none focus:ring-2 focus:ring-rose-400 focus:ring-offset-2"
                      >
                        Shop Now
                      </button>
                    </Link>
                    </motion.div>
                   
                  </div>
                </div>
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious className="absolute left-4 top-1/2 -translate-y-1/2 z-10 bg-black/40 rounded-full p-3 text-white" />
        <CarouselNext className="absolute right-4 top-1/2 -translate-y-1/2 z-10 bg-black/40 rounded-full p-3 text-white" />
      </Carousel>
    </div>
  );
}

export default Carousal;
