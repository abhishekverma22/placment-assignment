import React from "react";
import { Link } from "react-router-dom";

const Home = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <Link
        to="/login"
        className="px-6 py-3 bg-blue-600 text-white rounded-xl font-medium text-lg shadow-md hover:bg-blue-700 transition"
      >
        Login
      </Link>
    </div>
  );
};

export default Home;
