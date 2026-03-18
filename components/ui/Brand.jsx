"use client";

import Image from "next/image";
import Link from "next/link";

export default function Brand() {
  const brands = [
    { name: "BMW", logo: "/b1.jpeg" },
    { name: "Mercedes", logo: "/b2.jpeg" },
    { name: "Audi", logo: "/b3.png" },
    { name: "Tesla", logo: "/b4.png" },
    { name: "Toyota", logo: "/b5.png" },
    { name: "Honda", logo: "/b6.png" },
    { name: "Hyundai", logo: "/b7.png" },
    { name: "Kia", logo: "/b8.jpeg" },
    { name: "Ford", logo: "/b9.jpeg" },
    { name: "Chevrolet", logo: "/b10.jpeg" },
    { name: "Nissan", logo: "/b11.png" },
    { name: "Jaguar", logo: "/b12.jpeg" },
    { name: "Lamborghini", logo: "/b13.png" },
    { name: "Ferrari", logo: "/b14.png" },
  ];

  return (
    <section className="bg-black py-20 px-6">

      <div className="max-w-7xl mx-auto text-center">

        {/* Heading */}
        <h2 className="text-4xl font-bold text-white mb-4">
          Explore by <span className="text-blue-500">Brand</span>
        </h2>

        <p className="text-gray-400 mb-14 max-w-xl mx-auto">
          Discover cars from the world’s most iconic automotive brands.
          Compare performance, design and innovation across manufacturers.
        </p>

        {/* Brand Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-6">

          {brands.map((brand, index) => (
            <Link
              key={index}
              href={`/brands/${brand.name.toLowerCase()}`}
              className="group flex flex-col items-center justify-center 
              bg-[#0c0c0c] border border-gray-800 rounded-xl 
              p-6 transition duration-300 hover:border-blue-500"
            >

              <div className="w-16 h-16 flex items-center justify-center mb-4">

                <Image
                  src={brand.logo}
                  alt={brand.name}
                  width={60}
                  height={60}
                  className="object-contain group-hover:scale-110 transition"
                />

              </div>

              <span className="text-sm text-gray-300 group-hover:text-white">
                {brand.name}
              </span>

            </Link>
          ))}

        </div>

        {/* Show More */}
        <div className="mt-14">

          <Link
            href="/brands"
            className="inline-block px-8 py-3 border border-blue-500 
            text-blue-400 rounded-md hover:bg-blue-600 hover:text-white transition"
          >
            View All Brands →
          </Link>

        </div>

      </div>

    </section>
  );
}