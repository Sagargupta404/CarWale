"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";

export default function Navbar() {
  const pathname = usePathname();

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "New Cars", path: "/cars" },
    { name: "Used Cars", path: "/used-cars" },
    { name: "Compare", path: "/compare" },
    { name: "News", path: "/news" },
  ];

  return (
    <nav className="fixed top-0 w-full bg-black/80 backdrop-blur-md border-b border-gray-800 z-50">

      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">

      {/* Logo */}
<div className="flex items-center gap-3 cursor-pointer">

  <Image
    src="/logoo.jpeg"
    alt="CarWale logo"
    width={32}
    height={30}
    className="rounded-full"
  />

  <div className="flex flex-col leading-tight">

    {/* Brand Name */}
    <span className="text-xl font-bold tracking-wide">
      <span className="text-white">Car</span>
      <span className="text-blue-500">Wale</span>
    </span>

    {/* Tagline */}
    <span className="text-xs text-gray-400">
      Find. Compare. Drive.
    </span>

  </div>

</div>
        {/* Navigation */}
        <div className="hidden md:flex items-center gap-8 text-sm font-medium">

          {navLinks.map((link) => (
            <Link
              key={link.path}
              href={link.path}
              className={`relative transition ${
                pathname === link.path
                  ? "text-blue-500"
                  : "text-gray-300 hover:text-white"
              }`}
            >
              {link.name}

              {/* Animated underline */}
              <span
                className={`absolute left-0 -bottom-1 h-[2px] bg-blue-500 transition-all duration-300 ${
                  pathname === link.path ? "w-full" : "w-0 group-hover:w-full"
                }`}
              ></span>
            </Link>
          ))}

        </div>

        {/* Right Side */}
        <div className="flex items-center gap-4">

          {/* Login */}
          <button className="bg-blue-600 hover:bg-blue-700 text-white text-sm px-4 py-2 rounded-lg transition shadow-lg shadow-blue-600/20">
            Login
          </button>

        </div>

      </div>

    </nav>
  );
}