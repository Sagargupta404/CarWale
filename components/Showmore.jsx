"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";

const cars = [
  {
    img: "/cars/cp1.jpg",
    name: "BMW M4",
    tagline: "Pure Driving Pleasure",
    specs: "503 HP • 0-100 km/h in 3.8s",
  },
  {
    img: "/cars/cp2.jpg",
    name: "Tesla Model S",
    tagline: "Electric Power Redefined",
    specs: "Range 650 km • Autopilot AI",
  },
  {
    img: "/cars/cp3.jpg",
    name: "Lamborghini Huracán",
    tagline: "Engineered for Adrenaline",
    specs: "631 HP • Top Speed 325 km/h",
  },
  {
    img: "/cars/cp4.jpg",
    name: "Audi RS7",
    tagline: "Luxury Meets Performance",
    specs: "591 HP • Quattro AWD",
  },
  {
    img: "/cars/cp5.jpg",
    name: "Porsche 911",
    tagline: "Icon of Performance",
    specs: "0-100 km/h in 2.7s",
  },
];

export default function CarShowcase() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % cars.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="w-full h-screen relative overflow-hidden">

      {/* Images */}
      {cars.map((car, index) => (
        <div
          key={index}
          className={`absolute inset-0 transition-opacity duration-1000 ${
            index === current ? "opacity-100" : "opacity-0"
          }`}
        >
          <Image
            src={car.img}
            alt={car.name}
            fill
            className="object-cover"
            priority={index === 0}
          />
        </div>
      ))}

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/50"></div>

      {/* Text Content */}
      <AnimatePresence mode="wait">
        <motion.div
          key={current}
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -60 }}
          transition={{ duration: 0.8 }}
          className="absolute inset-0 flex flex-col items-center justify-center text-center text-white px-6"
        >
          <h2 className="text-5xl md:text-6xl font-extrabold mb-4">
            {cars[current].name}
          </h2>

          <p className="text-xl text-blue-400 mb-4">
            {cars[current].tagline}
          </p>

          <p className="text-gray-300 mb-8">
            {cars[current].specs}
          </p>

        
        </motion.div>
      </AnimatePresence>

    </div>
  );
}