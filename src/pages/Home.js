import React, { useEffect, useRef, useState } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';
import { useLocation, Link } from 'react-router-dom';

// Replace the skills array with detailed descriptions for each skill
const skills = [
  {
    category: 'Frontend',
    items: [
      { name: 'HTML', desc: 'Standard markup language to structure web pages.' },
      { name: 'CSS', desc: 'Styles your website’s layout, colors, and fonts.' },
      { name: 'JavaScript', desc: 'Makes web pages interactive and dynamic.' },
      { name: 'React.js', desc: 'JavaScript library for building fast, modular user interfaces.' }
    ]
  },
  {
    category: 'Backend',
    items: [
      { name: 'Java', desc: 'Object-oriented programming language used for robust backend systems.' },
      { name: 'Spring', desc: 'Java framework for building lightweight, enterprise-grade applications.' },
      { name: 'Spring Boot', desc: 'Simplifies Spring setup for fast backend microservice development.' },
      { name: 'Hibernate', desc: 'Java ORM tool to interact with databases using Java objects.' }
    ]
  },
  {
    category: 'Database',
    items: [
      { name: 'MySQL', desc: 'Widely-used open-source relational database for web apps.' }
    ]
  },
  {
    category: 'Tools',
    items: [
      { name: 'Git', desc: 'Version control system to track code changes and collaborate.' },
      { name: 'Maven', desc: 'Java build tool to manage project dependencies and automation.' },
      { name: 'Postman', desc: 'API development and testing tool for RESTful services.' },
      { name: 'Selenium', desc: 'Framework for automating browser-based tests.' },
      { name: 'JUnit', desc: 'Java testing framework for writing unit tests.' },
      { name: 'JMeter', desc: 'Tool for load testing and performance analysis.' },
      { name: 'Jira', desc: 'Agile project management and issue tracking platform.' }
    ]
  }
];

const projects = [
  {
    title: 'Mask Detection & Social Distancing',
    tech: 'Python, OpenCV, Deep Learning',
    desc: 'AI-powered system to detect face masks and monitor social distancing in real-time video streams.',
    img: require('../images/FamilyOut.jpg')
  },
  {
    title: 'Logistics & Courier Service App',
    tech: 'React, Electron, Selenium, REST API',
    desc: 'Desktop app for logistics management with automated testing and API integration.',
    img: require('../images/Logistics.jpeg')
  },
  {
    title: 'Task Management App',
    tech: 'React Native, Node.js, JWT',
    desc: 'Mobile app for task management with role-based access and real-time notifications.',
    img: require('../images/Task Management.jpeg')
  }
];

export default function Home() {
  const aboutRef = useRef();
  const skillsRef = useRef();
  const projectsRef = useRef();
  const experienceRef = useRef();
  const achievementsRef = useRef();
  const contactRef = useRef();
  const location = useLocation();
  const [showPage, setShowPage] = useState(false);

  useEffect(() => {
    AOS.init({ duration: 900, once: true, easing: 'ease-in-out' });
  }, []);

  useEffect(() => {
    // Add smooth fade-in effect when Home page is loaded (after Welcome)
    setShowPage(false);
    const timeout = setTimeout(() => setShowPage(true), 50);
    return () => clearTimeout(timeout);
  }, [location.pathname]);

  // For scrolling skills if more than 4
  const [skillScrollIdx, setSkillScrollIdx] = useState({});

  // Helper to get visible skills for each category
  const getVisibleSkills = (cat) => {
    const idx = skillScrollIdx[cat.category] || 0;
    return cat.items.slice(idx, idx + 4);
  };

  // Handler for scroll buttons
  const handleSkillScroll = (cat, dir) => {
    setSkillScrollIdx(prev => {
      const idx = prev[cat.category] || 0;
      let nextIdx = dir === 'next' ? idx + 1 : idx - 1;
      if (nextIdx < 0) nextIdx = 0;
      if (nextIdx > cat.items.length - 4) nextIdx = cat.items.length - 4;
      return { ...prev, [cat.category]: nextIdx };
    });
  };

  return (
    <div
      className={`min-h-screen text-white px-0 pb-8 transition-opacity duration-700 ${showPage ? 'opacity-100' : 'opacity-0'}`}
      style={{
        background: `linear-gradient(120deg, #232526 0%, #414345 100%)`,
        backgroundImage: `url('https://www.transparenttextures.com/patterns/cubes.png')`,
        backgroundRepeat: 'repeat',
        backgroundSize: 'auto',
        backgroundAttachment: 'fixed',
        backgroundPosition: 'top left',
      }}
    >
      {/* Hero Section */}
      <section
        className="flex flex-col md:flex-row items-center justify-between max-w-7xl mx-auto pt-16 pb-10 px-4"
        id="about"
        ref={aboutRef}
      >
        <div className="flex-1 flex flex-col items-center md:items-start text-center md:text-left" data-aos="fade-right">
          <div className="flex items-center gap-4 mb-4">
            <div className="bg-gradient-to-r from-yellow-400 to-pink-500 text-black font-bold rounded-full w-14 h-14 flex items-center justify-center text-3xl shadow-lg">RP</div>
            <div>
              <h1 className="text-3xl sm:text-4xl font-bold">Rajpal Vinayak Pawar</h1>
              <div className="text-yellow-400 font-semibold text-lg">Full Stack Java Developer</div>
            </div>
          </div>
          <div className="text-gray-100 mb-2">Pune, India</div>
          <div className="text-gray-100 text-sm mb-2">
            <span className="mr-4">📞 <a href="tel:+919359225337" className="hover:text-yellow-400">+91 9359225337</a></span>
            <span>📧 <a href="mailto:pawarrajpal54@gmail.com" className="hover:text-yellow-400">pawarrajpal54@gmail.com</a></span>
          </div>
          <div className="italic text-pink-200 mb-4">
            “Building Scalable, Performant, and Modern Web Applications with Java, Spring Boot, and React”
          </div>
          <p className="text-base text-gray-300 mb-4 max-w-xl">
            I am a passionate and performance-driven Full Stack Java Developer with hands-on expertise in designing and developing robust web applications. Proficient in both frontend technologies like React.js, JavaScript, and HTML/CSS, and backend systems using Java, Spring Boot, Hibernate.
          </p>
          <p className="text-base text-gray-300 mb-4 max-w-xl">
            I bring experience in building enterprise-grade solutions, optimizing backend performance, integrating modern UI components, and managing complex databases like MySQL. I take pride in writing clean, maintainable code and following agile methodologies and version control best practices using Git, Maven.
          </p>
          {/* <ul className="text-base text-gray-300 mb-4 max-w-xl list-disc list-inside space-y-1">
            <li>Strong advocate for test-driven development, automation, and CI/CD pipelines.</li>
            <li>Skilled in API design, integration, and automated testing with Postman, JUnit, and Selenium.</li>
            <li>Excellent communicator and collaborator, thriving in agile, cross-functional teams.</li>
            <li>Quick learner, always exploring new frameworks, tools, and best practices in software engineering.</li>
            <li>Focused on delivering scalable, secure, and user-centric solutions for real-world business needs.</li>
          </ul> */}
          <Link
            to="/contact"
            className="inline-block bg-gradient-to-r from-yellow-400 to-pink-500 text-black font-semibold px-6 py-2 rounded shadow hover:scale-105 hover:from-pink-500 hover:to-yellow-400 transition"
          >
            Contact Me
          </Link>
        </div>
        <div className="flex-1 flex justify-center mt-8 md:mt-0" data-aos="fade-left">
          <img
            src={require('../images/homepage.png')}
            alt="Developer"
            className="w-61 h-61 object-contain rounded-xl  "
          />
        </div>
      </section>
      {/* Skills Section */}
      <section
        id="skills"
        ref={skillsRef}
        className="max-w-7xl mx-auto mt-12 px-4"
        data-aos="fade-up"
      >
        <h2 className="text-3xl font-bold mb-8 text-yellow-400">Skills</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
          {skills.map((cat, idx) => {
            const showScroll = cat.items.length > 4;
            const visibleSkills = showScroll ? getVisibleSkills(cat) : cat.items;
            const scrollIdx = skillScrollIdx[cat.category] || 0;
            // Skill page links
            let skillPage = '';
            if (cat.category === 'Frontend') skillPage = '/frontend';
            if (cat.category === 'Backend') skillPage = '/backend';
            if (cat.category === 'Database') skillPage = '/database';
            if (cat.category === 'Tools') skillPage = '/devops';
            if (cat.category === 'Soft Skills') skillPage = '/softskills';
            return (
              <div
                key={cat.category}
                className="bg-[#232427] bg-opacity-80 rounded-2xl p-7 shadow-lg flex flex-col items-center group hover:scale-105 hover:shadow-pink-400/40 transition-transform duration-300 relative"
                style={{ minHeight: 240 }}
                data-aos="zoom-in"
                data-aos-delay={idx * 100}
              >
                <div className="font-semibold text-2xl mb-3 text-pink-300">{cat.category}</div>
                <div className="relative w-full flex-1">
                  <ul className="space-y-3 w-full min-h-[180px]">
                    {visibleSkills.map(skill => (
                      <li
                        key={skill.name}
                        className="p-2 rounded transition-all duration-300 hover:bg-gradient-to-r hover:from-yellow-400 hover:to-pink-500 hover:text-black"
                      >
                        <div className="font-bold">{skill.name}</div>
                        <div className="text-gray-400 text-xs group-hover:text-black">{skill.desc}</div>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="flex items-center gap-2 w-full mt-auto pt-4">
                  {showScroll && (
                    <button
                      className="bg-gradient-to-r from-yellow-400 to-pink-500 text-black font-bold rounded-full w-8 h-8 flex items-center justify-center shadow hover:scale-110 transition"
                      style={{ outline: 'none', border: 'none' }}
                      onClick={() => handleSkillScroll(cat, 'prev')}
                      disabled={scrollIdx === 0}
                      tabIndex={-1}
                    >&lt;</button>
                  )}
                  <Link
                    to="/skills"
                    className="flex-1 px-4 py-2 rounded bg-gradient-to-r from-yellow-400 to-pink-500 text-black font-semibold shadow hover:scale-105 hover:from-pink-500 hover:to-yellow-400 transition text-center"
                    style={{ position: 'relative' }}
                    onClick={() => {
                      // Prevent scroll to bottom on navigation
                      setTimeout(() => window.scrollTo({ top: 0, behavior: 'auto' }), 0);
                    }}
                  >
                    About {cat.category}
                  </Link>
                  {showScroll && (
                    <button
                      className="bg-gradient-to-r from-yellow-400 to-pink-500 text-black font-bold rounded-full w-8 h-8 flex items-center justify-center shadow hover:scale-110 transition"
                      style={{ outline: 'none', border: 'none' }}
                      onClick={() => handleSkillScroll(cat, 'next')}
                      disabled={scrollIdx >= cat.items.length - 4}
                      tabIndex={-1}
                    >&gt;</button>
                  )}
                </div>
               
              </div>
            );
          })}
        </div>
      </section>
      {/* Projects Section */}
      <section
        id="projects"
        ref={projectsRef}
        className="max-w-7xl mx-auto mt-16 px-4"
        data-aos="fade-up"
      >
        <h2 className="text-2xl font-bold mb-6 text-yellow-400">Projects</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((proj, idx) => (
            <div
              key={proj.title}
              className="bg-[#232427] bg-opacity-90 rounded-xl p-5 shadow-lg flex flex-col items-center group hover:scale-105 hover:shadow-pink-400/40 transition-transform duration-300"
              style={{ perspective: '800px', transformStyle: 'preserve-3d', minHeight: 340 }}
              data-aos="fade-up"
              data-aos-delay={idx * 100}
            >
              <img src={proj.img} alt={proj.title} className="rounded mb-3 h-36 w-full object-contain bg-white bg-opacity-10 group-hover:scale-105 transition-transform duration-300" />
              <div className="font-semibold text-lg mb-1 text-pink-300">{proj.title}</div>
              <div className="text-xs text-gray-400 mb-1">{proj.tech}</div>
              <div className="text-sm text-gray-200 text-center mb-3">{proj.desc}</div>
              <Link
                to="/projects"
                className="mt-auto px-4 py-2 rounded bg-gradient-to-r from-yellow-400 to-pink-500 text-black font-semibold shadow hover:scale-105 hover:from-pink-500 hover:to-yellow-400 transition text-center"
              >
                About Project
              </Link>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}