"use client";

import { useState } from "react";
import cars from "@/data/usedCar.json";
import Image from "next/image";

export default function UsedCarsPage() {

  const [selectedCar, setSelectedCar] = useState(null);

  return (
    
    <div className="bg-black text-white min-h-screen pt-24">

      <div className="max-w-7xl mx-auto px-6">

        <h1 className="text-4xl font-bold mb-10 text-center">
          Used Cars <span className="text-blue-500">Marketplace</span>
        </h1>

        {/* MAIN LAYOUT */}

        <div className="grid md:grid-cols-[260px_1fr] gap-10">

          {/* SIDEBAR FILTERS */}

          <div className="bg-[#0c0c0c] border border-gray-800 p-6 rounded-xl h-fit sticky top-24">

            <h2 className="text-xl font-semibold mb-6">
              Filters
            </h2>

            {/* Brand */}

            <div className="mb-6">

              <p className="text-sm mb-2 text-gray-400">Brand</p>

              <select className="w-full bg-black border border-gray-700 p-2 rounded">

                <option>All Brands</option>
                <option>Toyota</option>
                <option>BMW</option>
                <option>Hyundai</option>

              </select>

            </div>

            {/* Fuel */}

            <div className="mb-6">

              <p className="text-sm mb-2 text-gray-400">Fuel Type</p>

              <select className="w-full bg-black border border-gray-700 p-2 rounded">

                <option>Any</option>
                <option>Petrol</option>
                <option>Diesel</option>
                <option>Hybrid</option>

              </select>

            </div>

            {/* Transmission */}

            <div className="mb-6">

              <p className="text-sm mb-2 text-gray-400">Transmission</p>

              <select className="w-full bg-black border border-gray-700 p-2 rounded">

                <option>Any</option>
                <option>Manual</option>
                <option>Automatic</option>

              </select>

            </div>

            {/* Location */}

            <div>

              <p className="text-sm mb-2 text-gray-400">Location</p>

              <select className="w-full bg-black border border-gray-700 p-2 rounded">

                <option>All Cities</option>
                <option>Delhi</option>
                <option>Mumbai</option>
                <option>Bangalore</option>

              </select>

            </div>

          </div>



          {/* CARS GRID */}

          <div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

              {cars.map((car) => (

                <div
                  key={car.id}
                  onClick={() => setSelectedCar(car)}
                  className="bg-[#0c0c0c] border border-gray-800 rounded-xl overflow-hidden hover:border-blue-500 cursor-pointer transition"
                >

                  <div className="relative h-[200px]">

                    <Image
                      src={car.image}
                      alt={car.model}
                      fill
                      className="object-cover"
                    />

                  </div>

                  <div className="p-5">

                    <h3 className="font-semibold">
                      {car.brand} {car.model}
                    </h3>

                    <p className="text-blue-400 font-bold">
                      ₹{car.price.toLocaleString()}
                    </p>

                    <p className="text-gray-400 text-sm">
                      {car.mileage} km • {car.fuel}
                    </p>

                    <p className="text-gray-500 text-sm">
                      📍 {car.location}
                    </p>

                  </div>

                </div>

              ))}

            </div>

          </div>

        </div>

      </div>


      {/* CAR DETAILS MODAL */}

      {selectedCar && (

        <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 px-6">

          <div className="bg-[#0c0c0c] max-w-4xl w-full rounded-xl p-8">

            <button
              onClick={() => setSelectedCar(null)}
              className="text-red-400 mb-4"
            >
              Close
            </button>

            <h2 className="text-2xl font-bold mb-4">
              {selectedCar.brand} {selectedCar.model}
            </h2>

            <div className="grid grid-cols-2 gap-4 text-sm">

              <p><b>Year:</b> {selectedCar.year}</p>
              <p><b>Mileage:</b> {selectedCar.mileage}</p>
              <p><b>Fuel:</b> {selectedCar.fuel}</p>
              <p><b>Transmission:</b> {selectedCar.transmission}</p>
              <p><b>Owner:</b> {selectedCar.owner}</p>
              <p><b>Color:</b> {selectedCar.color}</p>
              <p><b>Engine:</b> {selectedCar.engine}</p>
              <p><b>Power:</b> {selectedCar.power}</p>

            </div>

          </div>

        </div>

      )}

    </div>
  );
}