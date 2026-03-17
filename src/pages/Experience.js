import React from 'react';

export default function Experience() {
  return (
    <div
      className="p-6 max-w-3xl mx-auto text-white"
      style={{
        background: `linear-gradient(120deg, #232526 0%, #414345 100%)`,
        backgroundImage: `url('https://www.transparenttextures.com/patterns/cubes.png'), url('https://cdn.pixabay.com/photo/2017/01/10/19/05/computer-1967461_1280.jpg')`,
        backgroundRepeat: 'repeat, no-repeat',
        backgroundSize: 'auto, cover',
        backgroundPosition: 'top left, center',
        opacity: 1
      }}
    >
      <h2 className="text-3xl font-bold mb-4">Experience</h2>
      <div className="mb-2">
        <span className="font-semibold text-yellow-300">Suma Soft PVT LTD (Dec 2025 - Present)</span>
        <div className="text-sm text-gray-200">
          <span className="block font-semibold">Company Domain:</span>
          Information Technology (IT) Services and IT Consulting – Digital Transformation, Application Services, and Business Process Services.
        </div>
        <div className="text-sm text-gray-200 mt-1">
          <span className="block font-semibold">About Company:</span>
          Suma Soft Pvt. Ltd. is an IT solutions and consulting company specializing in digital transformation, application services, and business process management. The company helps organizations leverage technology and innovation to improve efficiency and drive sustainable growth.
        </div>
      <br></br>
      <h2 className="text-3xl font-bold mb-4">Currently Working</h2>
        <p className="text-base text-gray-200 mb-4">
          I currently work as a Technical Support Engineer at <span className="font-semibold text-yellow-200">Suma Soft Pvt. Ltd.</span>, where I provide technical assistance and troubleshooting support to clients. In my role, I handle customer issues through the Zendesk ticketing system, ensuring timely resolution and maintaining high service quality. I analyze technical problems, communicate solutions clearly, and collaborate with internal teams to resolve complex issues efficiently. This experience has helped me develop strong problem-solving, communication, and customer service skills while working in a fast-paced support environment..
        </p>

      </div>
    </div>
  );
}
