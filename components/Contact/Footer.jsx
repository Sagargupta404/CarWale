"use client";

import Link from "next/link";
import {
  FaFacebook,
  FaInstagram,
  FaTwitter,
  FaLinkedin,
  FaYoutube,
} from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-black text-gray-400 border-t border-gray-800">

      <div className="max-w-7xl mx-auto px-6 py-16 grid md:grid-cols-4 gap-10">

        {/* BRAND */}
        <div>
          <h2 className="text-2xl font-bold text-white mb-4">
            Car<span className="text-blue-500">Wale</span>
          </h2>

          <p className="text-sm leading-relaxed mb-6">
            Discover, compare and explore the best cars in the market.
            Your ultimate platform for car research, reviews and buying guidance.
          </p>

          <p className="text-sm">📧 support@carwale.com</p>
        </div>

        {/* EXPLORE */}
        <div>
          <h4 className="text-white font-semibold mb-4">Explore Cars</h4>

          <ul className="space-y-3 text-sm">
            <li><Link href="/cars" className="hover:text-white">All Cars</Link></li>
            <li><Link href="/electric-cars" className="hover:text-white">Electric Cars</Link></li>
            <li><Link href="/suv" className="hover:text-white">SUV Cars</Link></li>
            <li><Link href="/luxury" className="hover:text-white">Luxury Cars</Link></li>
            <li><Link href="/upcoming" className="hover:text-white">Upcoming Cars</Link></li>
          </ul>
        </div>

        {/* TOOLS */}
        <div>
          <h4 className="text-white font-semibold mb-4">Tools</h4>

          <ul className="space-y-3 text-sm">
            <li><Link href="/compare" className="hover:text-white">Compare Cars</Link></li>
            <li><Link href="/emi-calculator" className="hover:text-white">EMI Calculator</Link></li>
            <li><Link href="/car-reviews" className="hover:text-white">Car Reviews</Link></li>
            <li><Link href="/test-drive" className="hover:text-white">Book Test Drive</Link></li>
          </ul>
        </div>

        {/* SOCIAL + APP */}
        <div>
          <h4 className="text-white font-semibold mb-4">Stay Connected</h4>

          <div className="flex gap-4 text-xl mb-6">
            <a href="#" className="hover:text-blue-500"><FaFacebook /></a>
            <a href="#" className="hover:text-pink-500"><FaInstagram /></a>
            <a href="#" className="hover:text-sky-400"><FaTwitter /></a>
            <a href="#" className="hover:text-blue-400"><FaLinkedin /></a>
            <a href="#" className="hover:text-red-500"><FaYoutube /></a>
          </div>

          <p className="text-sm mb-4">Download Our App</p>

          <div className="flex gap-3">
            <button className="bg-gray-800 px-4 py-2 rounded-md text-xs hover:bg-gray-700">
              Google Play
            </button>

            <button className="bg-gray-800 px-4 py-2 rounded-md text-xs hover:bg-gray-700">
              App Store
            </button>
          </div>
        </div>

      </div>

      {/* BOTTOM BAR */}
      <div className="border-t border-gray-800 py-6 text-center text-sm text-gray-500">
        © {new Date().getFullYear()} CarWale. All rights reserved.
      </div>

    </footer>
  );
}