"use client";

import Link from "next/link";
import { Search, GitCompare, Calculator, Car } from "lucide-react";

export default function Features() {
  const features = [
    {
      icon: Search,
      title: "Smart Car Search",
      desc: "Find cars instantly by budget, fuel type, mileage and body style.",
      link: "/cars",
    },
    {
      icon: GitCompare,
      title: "Compare Cars",
      desc: "Compare specifications, performance and price side-by-side.",
      link: "/compare",
    },
    {
      icon: Calculator,
      title: "EMI Calculator",
      desc: "Estimate your monthly car payments with our smart calculator.",
      link: "/emi-calculator",
    },
    {
      icon: Car,
      title: "Book Test Drive",
      desc: "Schedule test drives with nearby dealerships in seconds.",
      link: "/test-drive",
    },
  ];

  return (
    <section className="relative w-full bg-black py-28 px-6">

      {/* Background Glow */}
      <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[900px] h-[500px] bg-blue-500/20 blur-[160px]" />

      <div className="relative max-w-7xl mx-auto">

        {/* Heading */}
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-bold text-white">
            Everything You Need to
            <span className="text-blue-500"> Find Your Car</span>
          </h2>

          <p className="text-gray-400 mt-6 max-w-xl mx-auto text-lg">
            Explore cars, compare specifications, calculate EMI and schedule
            test drives — all in one place.
          </p>
        </div>

        {/* Feature Grid */}
        <div className="grid md:grid-cols-4 gap-8">

          {features.map((feature, index) => {
            const Icon = feature.icon;

            return (
              <Link
                key={index}
                href={feature.link}
                className="rounded-2xl border border-white/10 
                bg-gradient-to-b from-white/[0.05] to-transparent
                backdrop-blur-xl p-8 block"
              >

                {/* Icon */}
                <div className="mb-6 flex items-center justify-center w-14 h-14 rounded-xl bg-blue-500/10 border border-blue-500/20 text-blue-400">
                  <Icon size={28} />
                </div>

                {/* Title */}
                <h3 className="text-xl font-semibold text-white mb-3">
                  {feature.title}
                </h3>

                {/* Description */}
                <p className="text-gray-400 text-sm leading-relaxed">
                  {feature.desc}
                </p>

              </Link>
            );
          })}

        </div>

      </div>
    </section>
  );
}