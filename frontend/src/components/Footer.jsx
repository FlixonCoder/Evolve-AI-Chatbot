import React from "react";
import { assets } from "../assets/assets";

const Footer = () => {
  return (
    <footer className="w-full bg-[#0A0A0E] border-t border-[#4A8BFF]/20 py-6">
      
      <div className="max-w-6xl mx-auto flex items-center justify-between px-6">

        {/* LEFT — College Logo */}
        <img
          src={assets.logo_college}
          alt="College Logo"
          className="h-20 object-contain drop-shadow-[0_0_10px_#4A8BFF55]"
        />

        {/* CENTER — Club Logo + Title */}
        <div className="flex flex-col items-center gap-1">
          <img
            src={assets.logo_club}
            alt="Evolve.AI Logo"
            className="h-16 object-contain drop-shadow-[0_0_10px_#FF4A4A55]"
          />
          <p className="text-[#F5F5F7] text-sm tracking-wide font-medium">
            EVOLVE.AI
          </p>
        </div>

        {/* RIGHT — Socials + Name */}
        <div className="text-right flex flex-col items-end gap-1">
          <p className="text-[#F5F5F7]/90 text-sm tracking-wide">
            Mohammed Saqib Junaid Khan
          </p>

          <div className="flex gap-4 text-sm">
            <a
              href="https://github.com/"
              target="_blank"
              className="text-[#00D9FF] hover:text-[#4A8BFF] transition"
            >
              GitHub
            </a>
            <a
              href="https://linkedin.com/"
              target="_blank"
              className="text-[#00D9FF] hover:text-[#4A8BFF] transition"
            >
              LinkedIn
            </a>
            <a
              href="https://instagram.com/"
              target="_blank"
              className="text-[#00D9FF] hover:text-[#4A8BFF] transition"
            >
              Instagram
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
