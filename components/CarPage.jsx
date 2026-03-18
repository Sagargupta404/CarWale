"use client";
import { useEffect, useState } from "react";

export default function CarPage() {
  const [cars, setCars] = useState([]);

  useEffect(() => {
    fetch("/api/cars")
      .then((res) => res.json())
      .then((data) => setCars(data));
  }, []);

  return (
    <div className="max-w-7xl mx-auto px-6 py-10">
      <h1 className="text-5xl font-bold mb-6 text-center">Available Cars</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-6 gap-6">
        {cars.map((car) => (
          <div
            key={car.id}
            className="bg-white rounded-2xl shadow-lg overflow-hidden hover:scale-105 transform transition"
          >
            <img src={car.image} alt={car.brand} className="w-full h-40  object-cover" />
            <div className="p-4">
              <h2 className="text-lg font-bold">{car.brand}</h2>
              <p className="text-gray-700">₹{car.price.toLocaleString()}</p>
              <p className="text-green-600 font-semibold">
                {car.discount}% OFF
              </p>
              <p className="text-sm text-gray-500">
                {car.fuel} • {car.transmission} • {car.year}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
