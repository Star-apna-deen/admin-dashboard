import React from "react";
import { FaUsers } from "react-icons/fa";
import { MdWork } from "react-icons/md";
import { motion } from "framer-motion";

const InternshipDashboard = ({ activeTab, showForm, setShowForm }) => {
  return (
    <div className="flex-1 p-6">
      {/* Top Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
        <motion.div
          initial={{ y: -20, opacity: 0 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="bg-white rounded-xl shadow p-5 flex items-center gap-4"
        >
          <MdWork className="text-3xl text-teal-600" />
          <div>
            <p className="text-gray-500 text-sm">TOTAL INTERNSHIP</p>
            <h2 className="text-xl font-bold">0</h2>
          </div>
        </motion.div>

        <motion.div className="bg-white rounded-xl shadow p-5 flex items-center gap-4">
          <FaUsers className="text-3xl text-teal-600" />
          <div>
            <p className="text-gray-500 text-sm">STATUS</p>
            <h2 className="text-xl font-semibold text-teal-600">Active</h2>
          </div>
        </motion.div>
      </div>

      {/* COURSES TAB */}
      {activeTab === "internship" && (
        <>
          {/* FORM  */}
          {showForm && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              exit={{ opacity: 0 }}
              className="bg-white rounded-xl shadow p-6 mb-6"
            >
              <form className="space-y-4">
                <h2 className="text-xl font-semibold">Create New Internship</h2>

                {/* Title + Date */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-1">
                      Title *
                    </label>
                    <input
                      type="text"
                      placeholder="Enter course title"
                      className="w-full border p-2 rounded focus:ring-2 focus:ring-teal-400"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-1">
                      Company Name *
                    </label>
                    <input
                      type="text"
                      placeholder="Company name"
                      className="w-full border p-2 rounded focus:ring-2 focus:ring-teal-400"
                    />
                  </div>
                </div>

                {/* Date + Duration */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-1">
                      Start Date
                    </label>
                    <input
                      type="date"
                      className="w-full border p-2 rounded focus:ring-2 focus:ring-teal-400"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-1">
                      Duration *
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. 3 Months"
                      className="w-full border p-2 rounded focus:ring-2 focus:ring-teal-400"
                    />
                  </div>
                </div>

                {/* Mode + Location */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-1">
                      Mode
                    </label>
                    <select className="w-full border p-2 rounded focus:ring-2 focus:ring-teal-400">
                      <option>Remote</option>
                      <option>Onsite</option>
                      <option>Hybrid</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-1">
                      Location
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. Bhopal"
                      className="w-full border p-2 rounded focus:ring-2 focus:ring-teal-400"
                    />
                  </div>
                </div>

                {/* Stipend + Openings */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-1">
                      Stipend
                    </label>
                    <input
                      type="text"
                      placeholder="₹5000/month"
                      className="w-full border p-2 rounded focus:ring-2 focus:ring-teal-400"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-1">
                      Openings
                    </label>
                    <input
                      type="number"
                      placeholder="No. of openings"
                      className="w-full border p-2 rounded focus:ring-2 focus:ring-teal-400"
                    />
                  </div>
                </div>

                {/* Description */}
                <div>
                  <label className="block text-sm font-medium mb-1">
                    Description *
                  </label>
                  <textarea
                    rows="4"
                    placeholder="Enter internship description"
                    className="w-full border p-2 rounded focus:ring-2 focus:ring-teal-400"
                  />
                </div>

                {/* Requirement */}
                <div>
                  <label className="block text-sm font-medium mb-1">
                    Requirement
                  </label>
                  <textarea
                    rows="3"
                    placeholder="Enter requirements"
                    className="w-full border p-2 rounded focus:ring-2 focus:ring-teal-400"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-1">
                    Last Date to Apply
                  </label>
                  <input
                    type="date"
                    className="w-full border p-2 rounded focus:ring-2 focus:ring-teal-400"
                  />
                </div>

                {/* Image */}
                <div>
                  <label className="block text-sm font-medium mb-1">
                    Upload Image
                  </label>
                  <input
                    type="file"
                    className="w-full border p-2 rounded bg-gray-50"
                  />
                </div>

                {/* Buttons */}
                <div className="flex justify-end gap-3 pt-2">
                  <motion.button
                    whileTap={{ scale: 0.95 }}
                    whileHover={{ scale: 1.05 }}
                    type="button"
                    onClick={() => setShowForm(false)}
                    className="px-5 py-2 rounded-lg border text-gray-600 hover:bg-gray-100"
                  >
                    Cancel
                  </motion.button>

                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    type="submit"
                    className="bg-gradient-to-r from-teal-400 to-blue-700 text-white px-6 py-2 rounded-lg"
                  >
                    Create internship
                  </motion.button>
                </div>
              </form>
            </motion.div>
          )}

          {/*  LIST */}
        </>
      )}
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="bg-white rounded-xl shadow p-6"
      >
        <h2 className="text-lg font-semibold mb-2">Internships List</h2>

        <div className="text-gray-400 text-center py-6">
          No intership yet. Create your first internship!
        </div>
      </motion.div>
    </div>
  );
};

export default InternshipDashboard;
