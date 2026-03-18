"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";

const columns = [
  ["/p/c1.jpg", "/p/c2.jpg", "/p/c3.jpg", "/p/c4.jpg"],
  ["/p/c5.jpg", "/p/c6.jpg", "/p/c7.jpg", "/p/c8.jpg"],
  ["/p/c9.jpg", "/p/c10.jpg", "/p/c11.jpg", "/p/c12.jpg"],
  ["/p/c13.jpg", "/p/c14.jpg", "/p/c15.jpg", "/p/c16.jpg"],
];

export default function FullScreenGallery() {
  const [indexes, setIndexes] = useState([0, 0, 0, 0]);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndexes((prev) =>
        prev.map((i, col) => (i + 1) % columns[col].length)
      );
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative flex w-screen h-screen overflow-hidden">

      {/* Gallery Columns */}
      {columns.map((col, colIndex) => (
        <div
          key={colIndex}
          className="relative w-1/4 h-full overflow-hidden group"
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={indexes[colIndex]}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.7, ease: "easeInOut" }}
              className="absolute inset-0"
            >
              <Image
                src={col[indexes[colIndex]]}
                alt={`Car ${colIndex}`}
                fill
                priority
                className="object-cover transition-transform duration-700 group-hover:scale-110 group-hover:brightness-75"
              />
            </motion.div>
          </AnimatePresence>
        </div>
      ))}

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/50"></div>

      {/* Center Text */}
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center text-white px-6">

        <h1 className="text-5xl md:text-6xl font-extrabold mb-6 leading-tight">
          Discover Cars <span className="text-blue-500">That Define Power</span>
        </h1>

        <p className="max-w-2xl text-lg text-gray-300 mb-8">
          Explore performance, luxury, and innovation. Compare top brands,
          discover features, and find the perfect car for your lifestyle.
        </p>

        <Link
          href="/cars"
          className="px-8 py-4 bg-blue-600 hover:bg-blue-700 rounded-lg text-lg font-semibold transition"
        >
          Find Your Dream Car →
        </Link>

      </div>
    </div>
  );
}