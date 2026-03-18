"use client";

import { useState } from "react";
import cars from "@/data/car.json";
import Image from "next/image";

export default function ComparePage() {

  const [car1, setCar1] = useState(null);
  const [car2, setCar2] = useState(null);

  const getCar = (name) => cars.find((car) => car.name === name);

  const specs = [
    { label: "Price", key: "price", format: (v) => `₹${v.toLocaleString()}` },
    { label: "Fuel Type", key: "fuel" },
    { label: "Top Speed", key: "topSpeed", format: (v) => `${v} km/h` },
    { label: "0-100 km/h", key: "acceleration", format: (v) => `${v} sec` },
    { label: "Horsepower", key: "horsepower", format: (v) => `${v} HP` },
    { label: "Sunroof", key: "sunroof", format: (v) => (v ? "Yes" : "No") },
    { label: "Autonomous Driving", key: "autonomous", format: (v) => (v ? "Yes" : "No") }
  ];

  return (
    <div className="bg-black text-white min-h-screen px-6 py-20">

      <div className="max-w-6xl mx-auto">

        {/* Header */}
        <div className="text-center mb-14">

          <h1 className="text-4xl font-bold">
            Compare <span className="text-blue-500">Cars</span>
          </h1>

          <p className="text-gray-400 mt-3">
            Select two cars to compare specifications and features.
          </p>

        </div>

        {/* Car selectors */}
        <div className="grid grid-cols-3 items-center gap-6 mb-10">

          <select
            onChange={(e) => setCar1(getCar(e.target.value))}
            className="bg-[#0c0c0c] border border-gray-700 p-3 rounded-lg"
          >
            <option>Select First Car</option>
            {cars.map((car) => (
              <option key={car.id}>{car.name}</option>
            ))}
          </select>

          <div className="text-center text-blue-500 font-bold text-lg">
            VS
          </div>

          <select
            onChange={(e) => setCar2(getCar(e.target.value))}
            className="bg-[#0c0c0c] border border-gray-700 p-3 rounded-lg"
          >
            <option>Select Second Car</option>
            {cars.map((car) => (
              <option key={car.id}>{car.name}</option>
            ))}
          </select>

        </div>

        {/* Car images */}
        <div className="grid grid-cols-3 items-center text-center mb-10">

          <div className="h-[180px] flex items-center justify-center">
            {car1 ? (
              <Image
                src="/cars/cp1.jpg"
                width={260}
                height={160}
                alt={car1.name}
                className="rounded-lg"
              />
            ) : (
              <div className="text-gray-500">Select a car</div>
            )}
          </div>

          <div className="text-gray-500"> </div>

          <div className="h-[180px] flex items-center justify-center">
            {car2 ? (
              <Image
                src="/cars/cp2.jpg"
                width={260}
                height={160}
                alt={car2.name}
                className="rounded-lg"
              />
            ) : (
              <div className="text-gray-500">Select a car</div>
            )}
          </div>

        </div>
{/* Specs comparison */}
<div className="bg-[#0c0c0c] border border-gray-800 rounded-xl overflow-hidden">

  {specs.map((spec) => (

    <div
      key={spec.key}
      className="grid grid-cols-3 border-b border-gray-800 py-4 px-6 items-center"
    >

      {/* Car 1 value */}
      <div className="text-center font-medium text-blue-400">

        {car1
          ? spec.format
            ? spec.format(car1[spec.key])
            : car1[spec.key]
          : "--"}

      </div>

      {/* Spec name in middle */}
      <div className="text-center text-gray-400 font-semibold text-sm">
        {spec.label}
      </div>

      {/* Car 2 value */}
      <div className="text-center font-medium text-green-400">

        {car2
          ? spec.format
            ? spec.format(car2[spec.key])
            : car2[spec.key]
          : "--"}

      </div>

    </div>

  ))}

</div>

      </div>

    </div>
  );
}
