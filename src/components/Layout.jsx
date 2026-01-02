import React from "react";
import Navbar from "./Navbar";

const Layout = ({ children }) => {
  return (
    <div className="min-h-screen bg-gray-950 text-gray-100">

      <Navbar />

      <div className="flex justify-center px-4 py-8">
        <div className="max-w-4xl w-full">
          {children}
        </div>
      </div>

    </div>
  );
};

export default Layout;
