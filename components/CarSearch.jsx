"use client";
import { useState, useEffect } from "react";

export default function CarSearch() {
  const [cars, setCars] = useState([]);
  const [filters, setFilters] = useState({ brand: "", fuel: "", maxPrice: "" });

  const fetchCars = async () => {
    const params = new URLSearchParams(filters);
    const res = await fetch(`/api/cars?${params.toString()}`);
    const data = await res.json();
    setCars(data);
  };

  useEffect(() => {
    fetchCars();
  }, [filters]);

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4">Search Cars</h2>
      
      <div className="flex gap-4 mb-6">
        <input
          type="text"
          placeholder="Brand"
          className="border p-2"
          onChange={(e) => setFilters({ ...filters, brand: e.target.value })}
        />
        <select
          onChange={(e) => setFilters({ ...filters, fuel: e.target.value })}
          className="border p-2"
        >
          <option value="">Fuel</option>
          <option value="Petrol">Petrol</option>
          <option value="Diesel">Diesel</option>
          <option value="EV">EV</option>
          <option value="Hybrid">Hybrid</option>
        </select>
        <input
          type="number"
          placeholder="Max Price"
          className="border p-2"
          onChange={(e) => setFilters({ ...filters, maxPrice: e.target.value })}
        />
      </div>

      <div className="grid grid-cols-3 gap-6">
        {cars.map((car) => (
          <div key={car._id} className="border p-4 rounded shadow hover:shadow-lg">
            <img src={car.image} alt={car.model} className="w-full h-40 object-cover rounded" />
            <h3 className="text-lg font-semibold">{car.brand} {car.model}</h3>
            <p>{car.year} • {car.fuel}</p>
            <p className="font-bold">₹ {car.price.toLocaleString()}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
