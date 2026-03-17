import React from 'react';
import { FaMapMarkerAlt, FaPhoneAlt, FaEnvelope, FaLinkedin, FaGithub, FaWhatsapp, FaTwitter, FaUserClock } from 'react-icons/fa';
import {FaXTwitter } from 'react-icons/fa6'

export default function Contact() {
  return (
    <div
      className="min-h-screen w-full flex flex-col items-center justify-center"
      style={{
        background: `linear-gradient(120deg, #232526 0%, #414345 100%)`,
        backgroundImage: `url('https://www.transparenttextures.com/patterns/cubes.png')`,
        backgroundRepeat: 'repeat',
        backgroundSize: 'auto',
        backgroundAttachment: 'fixed',
        backgroundPosition: 'top left',
      }}
    >
      <div
        className="p-8 max-w-lg w-full mx-auto text-white bg-[#232427]/80 rounded-2xl shadow-2xl flex flex-col items-center group relative overflow-hidden"
        style={{
          boxShadow: '0 12px 32px 0 rgba(80, 0, 120, 0.25), 0 2px 8px 0 rgba(255, 192, 203, 0.10), 0 1.5px 0 #fbbf24 inset',
          border: '1.5px solid #a78bfa',
          backdropFilter: 'blur(2px)',
          transition: 'transform 0.5s cubic-bezier(.4,2,.6,1), box-shadow 0.5s cubic-bezier(.4,2,.6,1)'
        }}
        onMouseEnter={e => {
          e.currentTarget.style.transform = 'scale(1.04) rotateY(0deg)';
          e.currentTarget.style.boxShadow = '0 24px 48px 0 rgba(251,191,36,0.18), 0 8px 32px 0 rgba(167,139,250,0.22), 0 2px 8px 0 rgba(255,192,203,0.13)';
        }}
        onMouseLeave={e => {
          e.currentTarget.style.transform = 'scale(1) rotateY(-6deg)';
          e.currentTarget.style.boxShadow = '0 12px 32px 0 rgba(80, 0, 120, 0.25), 0 2px 8px 0 rgba(255, 192, 203, 0.10), 0 1.5px 0 #fbbf24 inset';
        }}
      >
        {/* Animated gradient glow */}
        <span
          className="absolute -inset-1 z-0 rounded-2xl pointer-events-none"
          style={{
            background: 'radial-gradient(circle at 80% 20%, #fbbf24 0%, #a78bfa 60%, transparent 100%)',
            opacity: 0.18,
            filter: 'blur(18px)',
            transition: 'opacity 0.4s'
          }}
        />
        <h2 className="text-4xl font-bold mb-6 text-yellow-400 drop-shadow-lg z-10">Contact Me</h2>
        <div className="flex flex-col gap-5 w-full z-10">
          <div className="flex items-center gap-4">
            <FaMapMarkerAlt className="text-pink-400 text-2xl drop-shadow" />
            <span className="text-lg">Pune, Maharashtra, India</span>
          </div>
          <div className="flex items-center gap-4">
            <FaPhoneAlt className="text-green-400 text-2xl drop-shadow" />
            <a href="tel:+918459258271" className="hover:text-yellow-400 text-lg transition">+91 9359225337</a>
          </div>
          <div className="flex items-center gap-4">
            <FaEnvelope className="text-blue-400 text-2xl drop-shadow" />
            <a href="mailto:saurabhbarkul007@gmail.com" className="hover:text-yellow-400 text-lg transition">pawarrajpal54@gmail.com</a>
          </div>
          <div className="flex items-center gap-4">
            <FaLinkedin className="text-blue-600 text-2xl drop-shadow" />
            <a href="https://www.linkedin.com/in/rajpal-pawar-a369b4233/?skipRedirect=true" target="_blank" rel="noopener noreferrer" className="hover:text-yellow-400 text-lg transition">
              linkedin.com/in/rajpalpawar
            </a>
          </div>
          <div className="flex items-center gap-4">
            <FaGithub className="text-gray-300 text-2xl drop-shadow" />
            <a href="https://github.com/RajpalPawar" target="_blank" rel="noopener noreferrer" className="hover:text-yellow-400 text-lg transition">
              github.com/rajpalpawar
            </a>
          </div>
          <div className="flex items-center gap-4">
            <FaWhatsapp className="text-green-500 text-2xl drop-shadow" />
            <a href="https://wa.me/919359225337" target="_blank" rel="noopener noreferrer" className="hover:text-yellow-400 text-lg transition">
              wa.me/919359225337
            </a>
          </div>
          <div className="flex items-center gap-4">
            <FaXTwitter className="text-blue-400 text-2xl drop-shadow" />
            <a href="https://x.com/RajpalPawa58769" target="_blank" rel="noopener noreferrer" className="hover:text-yellow-400 text-lg transition">
              twitter.com/rajpalpawar
            </a>
          </div>
          <div className="flex items-center gap-4">
            <FaUserClock className="text-yellow-400 text-2xl drop-shadow" />
            <span className="text-lg">Open to freelance, remote, and full-time opportunities</span>
          </div>
        </div>
      </div>
    </div>
  );
}
