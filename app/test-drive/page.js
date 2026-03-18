"use client";

import { useState } from "react";

export default function TestDriveP() {

  const [form, setForm] = useState({
    name: "",
    aadhar: "",
    license: "",
    location: "",
  });

  const [response, setResponse] = useState(null);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const res = await fetch("/api/testdrive", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(form),
    });

    const data = await res.json();
    setResponse(data);
  };

  const handleCancel = async (id) => {

    const res = await fetch(`/api/testdrive/${id}`, {
      method: "DELETE",
    });

    const data = await res.json();

    if (data.success) {
      setResponse(null);
      alert("Booking cancelled successfully");
    }

  };

  return (

    <div className="bg-black text-white min-h-screen pt-24 pb-20 px-6">

      <div className="max-w-6xl mx-auto">

        {/* HERO */}
        <div className="text-center mb-16">

          <h1 className="text-4xl font-bold mb-4">
            Book a <span className="text-blue-500">Test Drive</span>
          </h1>

          <p className="text-gray-400 max-w-xl mx-auto">
            Experience your dream car before buying. Schedule a test drive at
            your nearest showroom and feel the performance yourself.
          </p>

        </div>


        <div className="grid md:grid-cols-2 gap-10 items-start">

          {/* INFORMATION SECTION */}

          <div className="space-y-6">

            <div className="bg-[#0c0c0c] border border-gray-800 p-6 rounded-xl">

              <h2 className="text-xl font-semibold mb-3">
                Why Take a Test Drive?
              </h2>

              <ul className="space-y-2 text-gray-400 text-sm">
                <li>• Experience real driving comfort</li>
                <li>• Test acceleration and handling</li>
                <li>• Explore features and technology</li>
                <li>• Understand ride quality before buying</li>
              </ul>

            </div>


            <div className="bg-[#0c0c0c] border border-gray-800 p-6 rounded-xl">

              <h2 className="text-xl font-semibold mb-3">
                What You Need
              </h2>

              <ul className="space-y-2 text-gray-400 text-sm">
                <li>• Valid Driving License</li>
                <li>• Identity verification (Aadhar)</li>
                <li>• Preferred showroom location</li>
              </ul>

            </div>

          </div>


          {/* FORM */}

          <div className="bg-[#0c0c0c] border border-gray-800 p-6 rounded-xl">

            {!response && (

              <form onSubmit={handleSubmit} className="space-y-4">

                <h2 className="text-xl font-semibold mb-4">
                  Test Drive Details
                </h2>

                <input
                  type="text"
                  name="name"
                  placeholder="Full Name"
                  onChange={handleChange}
                  required
                  className="w-full p-3 bg-black border border-gray-700 rounded"
                />

                <input
                  type="text"
                  name="aadhar"
                  placeholder="Aadhar Number"
                  onChange={handleChange}
                  required
                  className="w-full p-3 bg-black border border-gray-700 rounded"
                />

                <input
                  type="text"
                  name="license"
                  placeholder="Driving License Number"
                  onChange={handleChange}
                  required
                  className="w-full p-3 bg-black border border-gray-700 rounded"
                />

                <input
                  type="text"
                  name="location"
                  placeholder="Preferred Showroom Location"
                  onChange={handleChange}
                  required
                  className="w-full p-3 bg-black border border-gray-700 rounded"
                />

                <button
                  type="submit"
                  className="w-full bg-blue-600 py-3 rounded hover:bg-blue-700 transition"
                >
                  Book Test Drive
                </button>

              </form>

            )}


            {/* SUCCESS RESPONSE */}

            {response && response.success && (

              <div className="space-y-4">

                <h2 className="text-xl font-bold text-green-400">
                  Test Drive Confirmed
                </h2>

                <div className="text-sm space-y-1 text-gray-300">

                  <p><b>Name:</b> {response.booking.name}</p>
                  <p><b>Aadhar:</b> {response.booking.aadhar}</p>
                  <p><b>License:</b> {response.booking.license}</p>
                  <p><b>Location:</b> {response.booking.location}</p>

                </div>


                <div className="bg-black border border-gray-700 p-4 rounded">

                  <h3 className="font-semibold mb-1">
                    Advisor Contact
                  </h3>

                  <p>Mr. Yogiraj</p>
                  <p className="text-blue-400 font-semibold">
                    +91-9876543210
                  </p>

                </div>


                <button
                  onClick={() => handleCancel(response.booking._id)}
                  className="w-full bg-red-600 py-3 rounded hover:bg-red-700"
                >
                  Cancel Booking
                </button>

              </div>

            )}

          </div>

        </div>

      </div>

    </div>

  );
}
