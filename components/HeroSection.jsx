"use client";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";

const images = [
  "/cars/cc1.jpg",
  "/cars/cc2.jpg",
  "/cars/cc3.jpg",
  "/cars/cc4.jpg",
];

export default function HeroSection() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % images.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="w-full">

      <div className="relative w-full h-[109vh] overflow-hidden">

        {/* Background Slider */}
        <AnimatePresence>
          <motion.img
            key={images[index]}
            src={images[index]}
            alt="Car Banner"
            className="absolute w-full h-full object-cover"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1 }}
          />
        </AnimatePresence>

        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-black/50"></div>

        {/* Content */}
        <div className="absolute inset-0 flex flex-col justify-center items-center text-center text-white px-6">

          {/* Heading */}
          <h1 className="text-4xl md:text-6xl font-bold leading-tight mb-4">
            Find Your <span className="text-blue-400">Dream Car</span>
          </h1>

          {/* Subtext */}
          <p className="max-w-xl text-gray-200 mb-8">
            Explore the latest cars, compare features, and choose the perfect
            vehicle that fits your lifestyle and budget.
          </p>

 {/* Buttons */}
<div className="flex gap-4">

  <Link
    href="/cars"
    className="bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded-lg font-semibold transition"
  >
    Explore Cars
  </Link>

  <Link
    href="/compare"
    className="border border-white px-6 py-3 rounded-lg hover:bg-white hover:text-black transition"
  >
    Compare Models
  </Link>

</div>

        </div>

      </div>

    </div>
  );
}