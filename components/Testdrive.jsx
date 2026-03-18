"use client";
import { useState } from "react";

export default function Testdrive({ carId }) {
  const [form, setForm] = useState({
    name: "", email: "", phone: "", preferredDate: "", message: ""
  });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    const res = await fetch("/api/testdrive", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...form, carId }),
    });
    const data = await res.json();
    setLoading(false);

    if (data.success) {
      setSuccess("Your test drive request has been submitted!");
      setForm({ name: "", email: "", phone: "", preferredDate: "", message: "" });
    } else {
      setSuccess("Failed to submit request.");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="bg-gray-900 text-white p-6  rounded-lg max-w-md mx-auto space-y-4">
      <h2 className="text-xl font-semibold">Book a Test Drive</h2>

      <input name="name" value={form.name} onChange={handleChange} placeholder="Your Name" className="w-full p-2 rounded bg-gray-800" required />
      <input type="email" name="email" value={form.email} onChange={handleChange} placeholder="Email" className="w-full p-2 rounded bg-gray-800" required />
      <input type="tel" name="phone" value={form.phone} onChange={handleChange} placeholder="Phone Number" className="w-full p-2 rounded bg-gray-800" required />
      <input type="date" name="preferredDate" value={form.preferredDate} onChange={handleChange} className="w-full p-2 rounded bg-gray-800" required />
      <textarea name="message" value={form.message} onChange={handleChange} placeholder="Message (Optional)" className="w-full p-2 rounded bg-gray-800"></textarea>

      <button type="submit" className="bg-blue-600 hover:bg-blue-500 px-4 py-2 rounded w-full" disabled={loading}>
        {loading ? "Submitting..." : "Book Test Drive"}
      </button>

      {success && <p className="text-green-400 mt-2">{success}</p>}
    </form>
  );
}
