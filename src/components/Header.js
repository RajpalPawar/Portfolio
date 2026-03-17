import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { FaWhatsapp, FaGithub } from 'react-icons/fa';
import { FaXTwitter } from 'react-icons/fa6';

export default function Header() {
  const [open, setOpen] = useState(false);

  const handleNavClick = () => setOpen(false);

  return (
    <>
      {/* Main Nav */}
<nav className="bg-gradient-to-r from-gray-700 via-gray-500 to-gray-300 text-white p-3 shadow-md sticky top-0 z-50">        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between w-full">
          {/* Logo + Toggle */}
          <div className="flex items-center justify-between w-full lg:w-auto">
            <h1 className="text-xl text-white font-bold tracking-wide">Mr.Rajpal Pawar</h1>
            <button
              className="lg:hidden px-3 py-2 rounded bg-gray-800 text-white"
              onClick={() => setOpen(o => !o)}
              aria-label="Toggle menu"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d={open ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"} />
              </svg>
            </button>
          </div>
          {/* Navigation Links */}
          <div
            className={`
              ${open ? 'fixed inset-0 bg-white  bg-opacity-80 flex flex-col items-center justify-center z-50' : 'hidden'}
              lg:flex lg:static lg:bg-transparent lg:flex-row lg:items-center lg:justify-end lg:gap-6 lg:w-auto
            `}
            style={open ? { top: '56px' } : {}}
          >
            <Link
              to="/home"
              className="px-3 py-2 rounded transition font-semibold text-black hover:bg-gradient-to-r hover:from-yellow-400 hover:to-pink-500 hover:text-black"
              onClick={handleNavClick}
            >Home</Link>
            <Link
              to="/about"
              className="px-3 py-2 rounded transition font-semibold text-black hover:bg-gradient-to-r hover:from-yellow-400 hover:to-pink-500 hover:text-black"
              onClick={handleNavClick}
            >About</Link>
            <Link
              to="/skills"
              className="px-3 py-2 rounded transition font-semibold text-black hover:bg-gradient-to-r hover:from-yellow-400 hover:to-pink-500 hover:text-black"
              onClick={handleNavClick}
            >Skills</Link>
            <Link
              to="/projects"
              className="px-3 py-2 rounded transition font-semibold text-black hover:bg-gradient-to-r hover:from-yellow-400 hover:to-pink-500 hover:text-black"
              onClick={handleNavClick}
            >Projects</Link>
            <Link
              to="/education"
              className="px-3 py-2 rounded transition font-semibold text-black hover:bg-gradient-to-r hover:from-yellow-400 hover:to-pink-500 hover:text-black"
              onClick={handleNavClick}
            >Education</Link>
            <Link
              to="/experience"
              className="px-3 py-2 rounded transition font-semibold text-black hover:bg-gradient-to-r hover:from-yellow-400 hover:to-pink-500 hover:text-black"
              onClick={handleNavClick}
            >Experience</Link>
            <Link
              to="/contact"
              className="px-3 py-2 rounded transition font-semibold text-black hover:bg-gradient-to-r hover:from-yellow-400 hover:to-pink-500 hover:text-black"
              onClick={handleNavClick}
            >Contact</Link>
            {open && (
              <button
                className="absolute top-4 right-4 text-white text-2xl lg:hidden"
                onClick={() => setOpen(false)}
                aria-label="Close menu"
              >
                ×
              </button>
            )}
          </div>
        </div>
      </nav>
      {/* Second Header: Ticker Bar and Social Links */}
      <div className="w-full flex items-center h-10 relative z-40" style={{ background: 'rgba(0,0,0,0.6)' }}>
        <div
          className="flex-1 overflow-hidden h-full"
          style={{ minWidth: 0 }}
        >
          <div
            className="ticker-text"
            style={{
              display: 'inline-block',
              whiteSpace: 'nowrap',
              animation: 'ticker-scroll 18s linear infinite',
              fontWeight: 500,
              fontSize: '1rem',
              color: '#fff',
              cursor: 'pointer',
              paddingLeft: '100%',
              willChange: 'transform'
            }}
            tabIndex={0}
            onMouseEnter={e => { e.currentTarget.style.animationPlayState = 'paused'; }}
            onMouseLeave={e => { e.currentTarget.style.animationPlayState = 'running'; }}
          >
            &nbsp;Full Stack Developer &nbsp;|&nbsp; Java &nbsp;|&nbsp; React &nbsp;|&nbsp; Spring Boot &nbsp;|&nbsp; MySQL &nbsp;|&nbsp; Postman &nbsp;|&nbsp; Git &nbsp;|&nbsp; HTML &nbsp;|&nbsp; CSS &nbsp;|&nbsp; JavaScript &nbsp;|&nbsp;
          </div>
        </div>
      </div>
      {/* Fixed Social Icons: responsive vertical on desktop, horizontal at bottom on tablet/mobile */}
      <div>
        <div className="fixed top-1/2 right-4 -translate-y-1/2 flex-col gap-4 z-50 hidden md:flex">
          <a
            href="https://wa.me/9359225337"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-green-600 hover:bg-green-700 text-white p-2 rounded-full shadow transition"
            aria-label="WhatsApp"
          >
            <FaWhatsapp size={22} />
          </a>
          <a
            href="https://x.com/RajpalPawa58769"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-blue-500 hover:bg-blue-600 text-white p-2 rounded-full shadow transition"
            aria-label="Twitter"
          >
            <FaXTwitter size={22} />
          </a>
          <a
            href="https://github.com/RajpalPawar"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-gray-800 hover:bg-gray-900 text-white p-2 rounded-full shadow transition"
            aria-label="GitHub"
          >
            <FaGithub size={22} />
          </a>
        </div>
        <div className="fixed bottom-3 left-1/2 -translate-x-1/2 flex-row gap-6 z-50 flex md:hidden bg-black bg-opacity-80 px-6 py-2 rounded-full shadow">
          <a
            href="https://wa.me/919359225337"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-green-600 hover:bg-green-700 text-white p-2 rounded-full shadow transition"
            aria-label="WhatsApp"
          >
            <FaWhatsapp size={22} />
          </a>
          <a
            href="https://x.com/RajpalPawa58769"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-blue-500 hover:bg-blue-600 text-white p-2 rounded-full shadow transition"
            aria-label="Twitter"
          >
            <FaXTwitter size={22} />
          </a>
          <a
            href="https://github.com/RajpalPawar"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-gray-800 hover:bg-gray-900 text-white p-2 rounded-full shadow transition"
            aria-label="GitHub"
          >
            <FaGithub size={22} />
          </a>
        </div>
      </div>
      <style>
        {`
          @keyframes ticker-scroll {
            0% { transform: translateX(0); }
            100% { transform: translateX(-100%); }
          }
          .ticker-text:focus {
            outline: none;
          }
        `}
      </style>
    </>
  );
}
