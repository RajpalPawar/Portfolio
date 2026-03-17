import React from 'react';
import { FaLinkedin, FaGithub, FaEnvelope, FaPhoneAlt } from 'react-icons/fa';
import { FaXTwitter } from 'react-icons/fa6';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
<footer className="bg-gradient-to-r from-[#232526] via-[#414345] to-[#232526] text-slate-200 px-6 py-6 mt-10 flex flex-col md:flex-row items-center justify-between shadow-inner border-t border-gray-800 relative">      {/* Left: Logo and Name */}
      <div className="flex items-center gap-3 mb-4 md:mb-0">
        <div className="bg-gradient-to-r from-yellow-400 to-pink-500 text-black font-bold rounded-full w-12 h-12 flex items-center justify-center text-2xl shadow-lg border-2 border-pink-300">RP</div>
        <span className="font-bold text-lg tracking-wide text-yellow-300">Mr.Rajpal Pawar</span>
      </div>
      {/* Center: Navigation Links */}  
      <div className="flex flex-col items-center">
        <nav className="flex flex-wrap gap-4 justify-center mb-2 md:mb-0">
          <Link to="/" className="hover:text-yellow-400 transition font-semibold">Home</Link>
          <Link to="/about" className="hover:text-yellow-400 transition font-semibold">About</Link>
          <Link to="/skills" className="hover:text-yellow-400 transition font-semibold">Skills</Link>
          <Link to="/projects" className="hover:text-yellow-400 transition font-semibold">Projects</Link>
          <Link to="/education" className="hover:text-yellow-400 transition font-semibold">Education</Link>
          <Link to="/contact" className="hover:text-yellow-400 transition font-semibold">Contact</Link>
        </nav>
        <p className="text-xs text-gray-400 mt-1 mb-1">&copy; 2026 the_raj_pawar. All rights reserved.</p>
      </div>
      {/* Right: Contact & Social */}
      <div className="flex flex-col items-center md:items-end gap-2">
        <div className="flex gap-3 mb-1">
          <a href="mailto:pawarrajpal54@gmail.com" className="hover:text-yellow-400 transition" title="Email">
            <FaEnvelope size={20} />
          </a>
          <a href="tel:+919359225337" className="hover:text-yellow-400 transition" title="Phone">
            <FaPhoneAlt size={20} />
          </a>
          <a href="https://www.linkedin.com/in/rajpal-pawar-a369b4233/" target="_blank" rel="noopener noreferrer" className="hover:text-blue-400 transition" title="LinkedIn">
            <FaLinkedin size={20} />
          </a>
          <a href="https://github.com/RajpalPawar" target="_blank" rel="noopener noreferrer" className="hover:text-gray-300 transition" title="GitHub">
            <FaGithub size={20} />
          </a>
          <a href="https://x.com/RajpalPawa58769" target="_blank" rel="noopener noreferrer" className="hover:text-blue-300 transition" title="Twitter">
            <FaXTwitter size={20} />
          </a>
        </div>
        <div className="text-xs text-gray-300">
          <span className="block">pawarrajpal54@gmail.com</span>
          <span className="block">+91 9359225337</span>
        </div>
      </div>
    </footer>
  );
}
