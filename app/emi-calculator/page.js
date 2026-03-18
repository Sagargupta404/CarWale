"use client";

import { useState } from "react";

export default function EmiCalculator() {

  const [price, setPrice] = useState(1500000);
  const [down, setDown] = useState(200000);
  const [rate, setRate] = useState(9);
  const [years, setYears] = useState(5);

  const loanAmount = price - down;
  const monthlyRate = rate / 12 / 100;
  const months = years * 12;

  const emi =
    (loanAmount * monthlyRate * Math.pow(1 + monthlyRate, months)) /
    (Math.pow(1 + monthlyRate, months) - 1);

  const totalPayment = emi * months;
  const totalInterest = totalPayment - loanAmount;

  return (
    <div className="bg-black text-white min-h-screen px-6 py-16">

      {/* Header */}
      <div className="max-w-5xl mx-auto text-center mb-14">

        <h1 className="text-4xl font-bold mb-4">
          Car Loan <span className="text-blue-500">EMI Calculator</span>
        </h1>

        <p className="text-gray-400 max-w-xl mx-auto">
          Plan your car purchase smarter. Estimate your monthly EMI,
          interest and total loan repayment instantly.
        </p>

      </div>

      {/* Calculator */}
      <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-10">

        {/* Input Section */}
        <div className="bg-[#0c0c0c] border border-gray-800 p-6 rounded-xl space-y-6">

          {/* Car price */}
          <div>
            <label className="text-gray-400">Car Price (₹)</label>

            <input
              type="number"
              value={price}
              onChange={(e) => setPrice(Number(e.target.value))}
              className="w-full mt-2 p-3 bg-black border border-gray-700 rounded"
            />
          </div>

          {/* Down payment */}
          <div>
            <label className="text-gray-400">Down Payment (₹)</label>

            <input
              type="number"
              value={down}
              onChange={(e) => setDown(Number(e.target.value))}
              className="w-full mt-2 p-3 bg-black border border-gray-700 rounded"
            />
          </div>

          {/* Interest rate */}
          <div>
            <label className="text-gray-400">Interest Rate (%)</label>

            <input
              type="number"
              value={rate}
              onChange={(e) => setRate(Number(e.target.value))}
              className="w-full mt-2 p-3 bg-black border border-gray-700 rounded"
            />
          </div>

          {/* Loan tenure */}
          <div>
            <label className="text-gray-400">Loan Tenure (Years)</label>

            <input
              type="number"
              value={years}
              onChange={(e) => setYears(Number(e.target.value))}
              className="w-full mt-2 p-3 bg-black border border-gray-700 rounded"
            />
          </div>

        </div>

        {/* Results */}
        <div className="bg-[#0c0c0c] border border-gray-800 p-6 rounded-xl space-y-6">

          <div className="text-center">

            <p className="text-gray-400">Monthly EMI</p>

            <h2 className="text-3xl text-blue-400 font-bold">
              ₹{Math.round(emi).toLocaleString()}
            </h2>

          </div>

          <div className="space-y-4">

            <div className="flex justify-between">
              <span className="text-gray-400">Loan Amount</span>
              <span>₹{loanAmount.toLocaleString()}</span>
            </div>

            <div className="flex justify-between">
              <span className="text-gray-400">Total Interest</span>
              <span className="text-red-400">
                ₹{Math.round(totalInterest).toLocaleString()}
              </span>
            </div>

            <div className="flex justify-between">
              <span className="text-gray-400">Total Payment</span>
              <span className="text-green-400">
                ₹{Math.round(totalPayment).toLocaleString()}
              </span>
            </div>

          </div>

        </div>

      </div>

      {/* Info Section */}
      <div className="max-w-4xl mx-auto mt-16 text-gray-400 text-sm leading-relaxed">

        <h3 className="text-xl text-white mb-4">
          How Car EMI Works
        </h3>

        <p>
          Car EMI (Equated Monthly Installment) is the amount you pay
          every month to repay your car loan. The EMI depends on three
          major factors: loan amount, interest rate and loan tenure.
        </p>

        <p className="mt-3">
          Increasing your down payment or reducing loan tenure can
          significantly reduce your interest burden and overall
          repayment amount.
        </p>

      </div>

    </div>
  );
}