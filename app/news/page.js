"use client";

import { useState } from "react";
import Image from "next/image";

export default function NewsPage() {

  const [expanded, setExpanded] = useState(null);

  const news = [
    {
      title: "Tesla Announces Next-Gen Battery Technology",
      date: "March 20, 2026",
      category: "Electric Cars",
      image: "/cars/cp1.jpg",
      short:
        "Tesla unveiled a new battery technology promising longer range and faster charging.",
      full:
        "The company claims the new battery pack will increase driving range by nearly 30 percent while reducing charging time significantly. Engineers also revealed improvements in energy density and cooling systems, allowing vehicles to perform better under extreme conditions. Industry analysts believe this technology could redefine electric mobility and accelerate global EV adoption."
    },
    {
      title: "BMW Launches New Electric SUV",
      date: "March 18, 2026",
      category: "Car Launch",
      image: "/cars/cp2.jpg",
      short:
        "BMW expands its electric lineup with a luxury SUV focused on performance and sustainability.",
      full:
        "The vehicle features a dual-motor electric system, delivering strong acceleration and intelligent all-wheel drive. BMW has also redesigned the interior with sustainable materials and a new curved digital display. With advanced driver assistance and long-range battery capability, the SUV aims to compete with premium electric vehicles globally."
    },
    {
      title: "Top 5 SUVs Launching in India This Year",
      date: "March 12, 2026",
      category: "Upcoming Cars",
      image: "/cars/cp3.jpg",
      short:
        "Several manufacturers are preparing to launch exciting new SUVs in the Indian market.",
      full:
        "Among the most anticipated models are electric SUVs from global brands alongside powerful petrol and hybrid options. Automakers are focusing on safety technology, large infotainment systems, and improved fuel efficiency. The upcoming launches are expected to intensify competition in the mid-size and premium SUV segments."
    },
    {
      title: "Audi Introduces AI Driving Assist",
      date: "March 5, 2026",
      category: "Technology",
      image: "/cars/cp4.jpg",
      short:
        "Audi revealed a new AI-powered driver assistance system designed for safer driving.",
      full:
        "The system analyzes real-time road conditions using advanced sensors and machine learning algorithms. It can assist drivers with lane changes, adaptive cruise control, and predictive braking. Audi believes the new system will significantly improve highway safety and reduce driver fatigue during long journeys."
    },
    {
      title: "Porsche Taycan Breaks EV Speed Record",
      date: "February 28, 2026",
      category: "Performance",
      image: "/cars/cp5.jpg",
      short:
        "Porsche's Taycan has set a new performance benchmark for electric cars.",
      full:
        "During a high-speed test session, the Taycan demonstrated exceptional acceleration and stability, reaching record speeds for a production electric vehicle. Engineers credited improvements in motor efficiency and battery cooling. The achievement highlights how electric vehicles are rapidly challenging traditional performance cars."
    }
  ];

  const toggle = (index) => {
    setExpanded(expanded === index ? null : index);
  };

  return (
    <div className="bg-black text-white min-h-screen">

      {/* Header */}
      <section className="text-center py-20 px-6">
        <h1 className="text-5xl font-bold mb-4">
          Automotive <span className="text-blue-500">News</span>
        </h1>

        <p className="text-gray-400 max-w-xl mx-auto">
          Stay updated with the latest launches, technology and trends from the
          automotive world.
        </p>
      </section>

      {/* News List */}
      <section className="max-w-6xl mx-auto px-6 pb-24 space-y-12">

        {news.map((item, index) => (

          <div
            key={index}
            className="grid md:grid-cols-[260px_1fr] gap-8 border-b border-gray-800 pb-10"
          >

            {/* Image */}
            <div className="relative h-[170px] rounded-lg overflow-hidden">
              <Image
                src={item.image}
                alt={item.title}
                fill
                className="object-cover"
              />
            </div>

            {/* Content */}
            <div>

              <p className="text-sm text-blue-400 mb-2">
                {item.date} • {item.category}
              </p>

              <h2 className="text-2xl font-semibold mb-3">
                {item.title}
              </h2>

              <p className="text-gray-400 mb-3">
                {item.short}
              </p>

              {expanded === index && (
                <p className="text-gray-400 mb-4">
                  {item.full}
                </p>
              )}

              <button
                onClick={() => toggle(index)}
                className="text-sm text-blue-400 hover:text-blue-300"
              >
                {expanded === index ? "Show Less ↑" : "Read More →"}
              </button>

            </div>

          </div>

        ))}

      </section>

    </div>
  );
}