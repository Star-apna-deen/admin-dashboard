import React from "react";
import { FiLogOut, FiMenu } from "react-icons/fi";
import logo from "../assets/company_logo2.png";
import { motion } from "motion/react";

const Navbar = ({ setOpen }) => {
  return (
    <div className="w-full bg-gradient-to-r from-teal-500 to-blue-800 text-white px-4 md:px-6 py-4 flex items-center shadow">
      {/* Left Section (Hamburger + Logo + Title) */}
      <div className="flex items-center gap-3">
        {/* Mobile Menu */}
        <button className="md:hidden text-2xl" onClick={() => setOpen(true)}>
          <FiMenu />
        </button>

        <div>
          <img
            src={logo}
            alt="logo"
            className="w-9 h-9 md:w-20 md:h-20 object-contain "
          />
        </div>
      </div>

      {/* Center (Content) */}
      <div className="absolute left-1/2 transform -translate-x-1/2">
        <h1 className="text-lg md:text-2xl font-semibold tracking-wide">
          Admin Dashboard
        </h1>
      </div>

      {/* Right Section (Logout) */}
      <motion.div
        whileInView={{ scale: 1.03 }}
        whileTap={{ scale: 0.97 }}
        className="ml-auto"
      >
        <button className="border border-white px-3 md:px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-white hover:text-black transition">
          <FiLogOut />
          <span className="hidden md:inline">Logout</span>
        </button>
      </motion.div>
    </div>
  );
};

export default Navbar;
