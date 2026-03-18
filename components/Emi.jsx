"use client";
import { useState } from "react";

export default function EmiCalculator() {
  const [form, setForm] = useState({
    loanAmount: "",
    interestRate: "",
    tenure: "",
  });

  const [emiData, setEmiData] = useState(null);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const calculateEmi = (e) => {
    e.preventDefault();
    const P = parseFloat(form.loanAmount);
    const annualRate = parseFloat(form.interestRate);
    const N = parseInt(form.tenure) * 12; // years → months
    const R = annualRate / 12 / 100;

    if (!P || !R || !N) return;

    const emi =
      (P * R * Math.pow(1 + R, N)) /
      (Math.pow(1 + R, N) - 1);

    const totalPayable = emi * N;
    const totalInterest = totalPayable - P;

    setEmiData({
      emi: emi.toFixed(2),
      totalPayable: totalPayable.toFixed(2),
      totalInterest: totalInterest.toFixed(2),
    });
  };

  return (
    <div className="max-w-xl mx-auto p-6 mt-10 border rounded shadow">
      <h2 className="text-2xl font-bold mb-4">🚗 Car Loan EMI Calculator</h2>

      <form onSubmit={calculateEmi} className="space-y-4">
        <input
          type="number"
          name="loanAmount"
          placeholder="Loan Amount (₹)"
          className="w-full p-2 border rounded"
          onChange={handleChange}
          required
        />
        <input
          type="number"
          name="interestRate"
          placeholder="Annual Interest Rate (%)"
          className="w-full p-2 border rounded"
          onChange={handleChange}
          required
        />
        <input
          type="number"
          name="tenure"
          placeholder="Loan Tenure (Years)"
          className="w-full p-2 border rounded"
          onChange={handleChange}
          required
        />

        <button
          type="submit"
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
        >
          Calculate EMI
        </button>
      </form>

      {emiData && (
        <div className="mt-6 p-4 border rounded bg-green-100">
          <h3 className="font-bold text-lg">📊 EMI Details</h3>
          <p><b>Monthly EMI:</b> ₹{emiData.emi}</p>
          <p><b>Total Payable:</b> ₹{emiData.totalPayable}</p>
          <p><b>Total Interest:</b> ₹{emiData.totalInterest}</p>
          <p className="mt-2 text-blue-700 font-semibold">
            For loan offers, contact Mr. Yogiraj 📞 98765xxxxx
          </p>
        </div>
      )}
    </div>
  );
}
