import React from 'react';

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
  },
  // Future project placeholders with dummy info
  {
    title: 'E-Commerce Analytics Dashboard',
    tech: 'React, Node.js, MongoDB',
    desc: 'A dashboard for visualizing sales, inventory, and customer analytics for e-commerce businesses.',
    img: 'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?auto=format&fit=crop&w=400&q=80'
  },
  {
    title: 'IoT Device Monitoring Platform',
    tech: 'Java, Spring Boot, MQTT, PostgreSQL',
    desc: 'Platform to monitor, control, and analyze IoT devices in real time with alerting and reporting features.',
    img: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=400&q=80'
  },
  {
    title: 'Personal Portfolio Website',
    tech: 'React, Tailwind CSS, Netlify',
    desc: 'A modern, responsive personal portfolio to showcase projects, skills, and contact information.',
    img: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=400&q=80'
  }
];

export default function Projects() {
  return (
    <div
      className="p-6 text-center text-white"
      style={{
        background: `linear-gradient(120deg, #232526 0%, #414345 100%)`,
        backgroundImage: `url('https://www.transparenttextures.com/patterns/cubes.png')`,
        backgroundRepeat: 'repeat',
        backgroundSize: 'auto',
        backgroundAttachment: 'fixed',
        backgroundPosition: 'top left',
        opacity: 1
      }}
    >
      <h2 className="text-3xl font-bold mb-6">Project Details</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-x-2 gap-y-8 justify-items-center">
        {projects.map((proj, i) => (
          <div
            key={i}
            className="bg-[#232427] w-72 md:w-80 rounded-lg flex flex-col items-center p-6 shadow transition-transform duration-200 hover:scale-105 hover:shadow-2xl hover:border-2 hover:border-pink-400"
          >
            <img src={proj.img} alt={proj.title} className="rounded mb-3 h-40 w-full object-cover" />
            <div className="font-semibold text-lg mb-1 text-pink-300">{proj.title}</div>
            <div className="text-xs text-gray-400 mb-1">{proj.tech}</div>
            <div className="text-sm text-gray-400 text-center">{proj.desc}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
