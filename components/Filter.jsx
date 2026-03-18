"use client";
import { useState, useEffect } from "react";
import carsData from "@/data/cars.json";

export default function Filter() {
  const [cars, setCars] = useState(carsData);
  const [filters, setFilters] = useState({
    brand: "",
    price: "",
    discount: "",
  });

  useEffect(() => {
    let filtered = carsData;

    if (filters.brand) {
      filtered = filtered.filter((car) =>
        car.brand.toLowerCase().includes(filters.brand.toLowerCase())
      );
    }

    if (filters.price === "low") {
      filtered = filtered.filter((car) => car.price < 20000);
    }

    if (filters.price === "mid") {
      filtered = filtered.filter(
        (car) => car.price >= 20000 && car.price <= 40000
      );
    }

    if (filters.price === "high") {
      filtered = filtered.filter((car) => car.price > 40000);
    }

    if (filters.discount === "upto5") {
      filtered = filtered.filter((car) => car.discount <= 5);
    }

    if (filters.discount === "6to8") {
      filtered = filtered.filter(
        (car) => car.discount >= 6 && car.discount <= 8
      );
    }

    if (filters.discount === "above8") {
      filtered = filtered.filter((car) => car.discount > 8);
    }

    setCars(filtered);
  }, [filters]);

  return (
    <div className="bg-black text-white min-h-screen px-6 py-14">

      <div className="max-w-7xl mx-auto">

        {/* Title */}
        <h1 className="text-4xl font-bold text-center mb-12">
          Explore <span className="text-blue-500">Cars</span>
        </h1>

        {/* Filters */}
        <div className="bg-[#0c0c0c] border border-gray-800 rounded-xl p-6 mb-12 flex flex-wrap gap-4 justify-center">

          {/* Brand */}
          <input
            type="text"
            placeholder="Search Brand..."
            value={filters.brand}
            onChange={(e) =>
              setFilters({ ...filters, brand: e.target.value })
            }
            className="bg-black border border-gray-700 px-4 py-2 rounded-lg"
          />

          {/* Price */}
          <select
            value={filters.price}
            onChange={(e) =>
              setFilters({ ...filters, price: e.target.value })
            }
            className="bg-black border border-gray-700 px-4 py-2 rounded-lg"
          >
            <option value="">Price Range</option>
            <option value="low">Below $20k</option>
            <option value="mid">$20k - $40k</option>
            <option value="high">Above $40k</option>
          </select>

          {/* Discount */}
          <select
            value={filters.discount}
            onChange={(e) =>
              setFilters({ ...filters, discount: e.target.value })
            }
            className="bg-black border border-gray-700 px-4 py-2 rounded-lg"
          >
            <option value="">Discount</option>
            <option value="upto5">Up to 5%</option>
            <option value="6to8">6% - 8%</option>
            <option value="above8">Above 8%</option>
          </select>

        </div>

        {/* Cars Grid */}
        <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">

          {cars.map((car) => (
            <div
              key={car.id}
              className="bg-[#0c0c0c] border border-gray-800 rounded-xl overflow-hidden hover:border-blue-500 transition"
            >

              <img
                src={car.image}
                alt={car.brand}
                className="w-full h-40 object-cover"
              />

              <div className="p-5">

                <h2 className="text-lg font-semibold">
                  {car.brand} {car.model}
                </h2>

                <p className="text-gray-400 text-sm mt-1">
                  Year: {car.year}
                </p>

                <p className="text-blue-400 font-semibold mt-2">
                  ${car.price.toLocaleString()}
                </p>

                <p className="text-green-500 text-sm mt-1">
                  Discount: {car.discount}%
                </p>

              </div>

            </div>
          ))}

        </div>

      </div>

    </div>
  );
}