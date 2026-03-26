import React from "react";
import { motion } from "framer-motion";
import { FaBook, FaUserGraduate } from "react-icons/fa";
import { MdAdd } from "react-icons/md";
import { useNavigate, useLocation } from "react-router-dom";
import { AiOutlineEyeInvisible } from "react-icons/ai";

const Sidebar = ({ open, setOpen, setActiveTab, setShowForm, showForm }) => {
  const navigate = useNavigate();
  const location = useLocation();

  return (
    <>
      {/* only mobile */}
      {open && (
        <div
          className="fixed inset-0 bg-black/40 z-40 md:hidden"
          onClick={() => {
            setOpen(false);

            setShowForm(false);
          }}
        />
      )}

      {/* Sidebar */}
      <motion.div
        initial={false}
        animate={{
          x: window.innerWidth < 768 ? (open ? 0 : -300) : 0,
        }}
        transition={{ duration: 0.3 }}
        className="fixed md:static z-50 w-72 bg-white shadow-lg p-5 min-h-screen"
      >
        <h2 className="text-teal-600 font-bold mb-4">CONTENT MANAGEMENT</h2>

        <div className="space-y-3">
          {/* courses */}
          <div
            onClick={() => {
              navigate("/");
              setOpen(false);
              setActiveTab("courses");
            }}
            className={`p-3 rounded-lg flex items-center gap-2 cursor-pointer
            ${
              location.pathname === "/"
                ? "bg-gradient-to-r from-teal-400 to-blue-600 text-white ring-2 ring-teal-300"
                : "bg-white border hover:bg-gray-100"
            }`}
          >
            <FaBook /> Courses
          </div>

          {/* internship */}
          <div
            onClick={() => {
              navigate("/internship");
              setActiveTab("internship");
              setOpen(false);
            }}
            className={`p-3 rounded-lg flex items-center gap-2 cursor-pointer
            ${
              location.pathname === "/internship"
                ? "bg-gradient-to-r from-teal-400 to-blue-600 text-white ring-2 ring-teal-300"
                : "bg-white border hover:bg-gray-100"
            }`}
          >
            <FaUserGraduate /> Internship
          </div>
        </div>

        {/* Add Button */}
        <button
          onClick={() => {
            setOpen(false);
            setShowForm(!showForm);
          }}
          className="mt-6 w-full py-3 rounded-lg bg-gradient-to-r from-teal-400 to-blue-700 text-white font-semibold flex items-center justify-center gap-2"
        >
          {showForm ? <AiOutlineEyeInvisible /> : <MdAdd />}
          {showForm ? "Hide Form" : "Add New"}
        </button>
      </motion.div>
    </>
  );
};

export default Sidebar;
