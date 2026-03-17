import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

import welcomeVideo from '../video/welcome.mp4';
import profileImg from '../images/profile.jpg';

export default function Welcome({ setShowHeaderFooter }) {
  const [seconds, setSeconds] = useState(10);
  const [showLoading, setShowLoading] = useState(true);
  const navigate = useNavigate();

  // Hide header/footer for first 5 seconds
  useEffect(() => {
    if (setShowHeaderFooter) setShowHeaderFooter(false);
    const timeout = setTimeout(() => {
      if (setShowHeaderFooter) setShowHeaderFooter(true);
    }, 5000);
    return () => clearTimeout(timeout);
  }, [setShowHeaderFooter]);

  // Countdown and redirect
  useEffect(() => {
    if (seconds === 0) {
      setShowLoading(false);
      setTimeout(() => navigate('/home'), 500); // small delay for loading
      return;
    }
    const timer = setTimeout(() => setSeconds(s => s - 1), 500);
    return () => clearTimeout(timer);
  }, [seconds, navigate]);

  return (
    <div
      className="flex flex-col items-center justify-center min-h-screen text-white text-center px-4"
      style={{
        background: `linear-gradient(120deg, #a78bfa 0%, #fbbf24 100%)`,
        backgroundImage: `url('https://www.transparenttextures.com/patterns/cubes.png')`,
        backgroundRepeat: 'repeat',
        backgroundSize: 'auto',
        backgroundAttachment: 'fixed',
        backgroundPosition: 'top left',
      }}
    >
      <h2 className="text-3xl sm:text-4xl font-bold mb-4 animate-scalefade">
        Welcome to <span className="text-yellow-300">Mr.Rajpal Pawar</span>
      </h2>

      {/* Video + Profile image */}
      <div className="relative w-[400px] h-[500px] mb-8 flex flex-col items-center justify-center">
        <video
          src={welcomeVideo}
          autoPlay
          loop
          muted
          playsInline
          className="rounded-xl w-full h-full object-cover"
        />

        {/* Profile image with animated border */}
        <div className="absolute -bottom-10 left-1/2 transform -translate-x-1/2">
          <div className="relative w-24 h-24 flex items-center justify-center">
            <img
              src={profileImg}
              alt="Profile"
              className="w-24 h-24 rounded-full border-4 border-white shadow-md object-cover z-10"
            />
            {showLoading && (
              <div className="absolute inset-0 flex items-center justify-center z-20 pointer-events-none">
                <span className="absolute w-full h-full rounded-full border-4 animate-spin-slow"></span>
              </div>
            )}
          </div>
        </div>
      </div>

      <p className="text-lg">Redirecting to Homepage in <span className="font-semibold">{seconds}</span> seconds...</p>

      <style>
        {`
          @keyframes scaleFade {
            0%, 100% { transform: scale(1); opacity: 1; }
            50% { transform: scale(1.15); opacity: 0.7; }
          }
          .animate-scalefade {
            animation: scaleFade 2s infinite;
          }
          .animate-spin-slow {
            border-top-color: transparent;
            border-right-color: transparent;
            border-bottom-color: #000;
            border-left-color: #000;
            animation: spin 1.2s linear infinite;
          }
          @keyframes spin {
            100% { transform: rotate(360deg); }
          }
        `}
      </style>
    </div>
  );
}
