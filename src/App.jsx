import React, { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/navbar";
import Sidebar from "./components/sidebar";
import CourseDashboard from "./components/Course-dashboard";
import InternshipDashboard from "./components/Internship-dashboard";
import AddCourses from "./components/addCourses";

function App() {
  const [open, setOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("courses");
  const [showForm, setShowForm] = useState(false);

  return (
    <BrowserRouter>
      <div className="bg-gray-100 min-h-screen">
        <Navbar setOpen={setOpen} />

        <div className="flex">
          <Sidebar
            open={open}
            setOpen={setOpen}
            setActiveTab={setActiveTab}
            setShowForm={setShowForm}
            showForm={showForm}
          />

          <div className="flex-1">
            <Routes>
              <Route
                path="/"
                element={
                  <CourseDashboard
                    activeTab={activeTab}
                    showForm={showForm}
                    setShowForm={setShowForm}
                  />
                }
              />
              <Route
                path="/internship"
                element={
                  <InternshipDashboard
                    activeTab={activeTab}
                    showForm={showForm}
                    setShowForm={setShowForm}
                  />
                }
              />
              <Route path="/add-courses" element={<AddCourses />} />
            </Routes>
          </div>
        </div>
      </div>
    </BrowserRouter>
  );
}

export default App;
