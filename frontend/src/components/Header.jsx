import React from "react";
import { assets } from "../assets/assets";

const Header = () => {
  return (
    <header className="w-full flex flex-col items-center pt-6 pb-10 bg-white">
      
      {/* Top Logos Row */}
      <div className="flex justify-between items-center w-full px-8 max-w-5xl">
        {/* Left - College Logo */}
        <img
          src={assets.logo_college}
          alt="College Logo"
          className="h-20 object-contain"
        />

        {/* Right - Club Logo */}
        <img
          src={assets.logo_club}
          alt="Club Logo"
          className="h-20 object-contain"
        />
      </div>

      {/* Headings */}
      <div className="mt-6 text-center">
        <h1 className="text-4xl font-bold tracking-wide text-gray-900">
          EVOLVE.AI
        </h1>

        <h2 className="text-xl font-semibold mt-2 tracking-wide text-gray-700">
          THE MOONCREST HEIST
        </h2>
      </div>

    </header>
  );
};

export default Header;
