import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";

const Start = () => {
  const navigate = useNavigate();
  const [show, setShow] = useState(false);

  useEffect(() => {
    // trigger animation after mount
    setTimeout(() => setShow(true), 200);
  }, []);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-yellow-50 overflow-hidden">
      
      {/* Brand */}
      <h1
        className={`text-7xl font-extrabold text-yellow-700 tracking-tight transition-all duration-700
        ${show ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
      >
        MindMate
      </h1>

      {/* Subtitle */}
      <p
        className={`mt-4 text-xl text-gray-600 transition-all duration-700 delay-200
        ${show ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}
      >
        AI-powered notes companion
      </p>

      {/* Button */}
      <button
        onClick={() => navigate("/login")}
        className={`mt-10 px-8 py-3 bg-yellow-500 text-white rounded-xl text-lg font-medium
        hover:bg-yellow-600 transition-all duration-700 delay-500
        ${show ? "opacity-100 scale-100" : "opacity-0 scale-95"}`}
      >
        Start
      </button>
    </div>
  );
};

export default Start;
