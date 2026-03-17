import React from 'react';

export default function About() {
  return (
    <div
      className="min-h-screen w-full flex flex-col items-center justify-start overflow-auto"
      style={{
        background: `linear-gradient(120deg, #232526 0%, #414345 100%)`,
        backgroundImage: `url('https://www.transparenttextures.com/patterns/cubes.png')`,
        backgroundRepeat: 'repeat',
        backgroundSize: 'auto',
        backgroundAttachment: 'fixed',
        backgroundPosition: 'top left',
      }}
    >
      <div className="p-6 max-w-3xl w-full mx-auto text-white flex flex-col items-center">
        <img
          src={require('../images/profile.jpg')}
          alt="Profile"
          className="w-32 h-32 rounded-full border-4 border-black mb-6 object-cover"
        />
        <h2 className="text-3xl font-bold mb-4">About Me</h2>
        <p className="text-lg text-center mb-4">
          Hello! I’m <span className="font-semibold text-yellow-300">Rajpal Vinayak Pawar</span>, a dedicated and detail-oriented Software Engineer based in Pune, India. With a strong foundation in computer science and hands-on experience in modern web development technologies, I specialize in crafting full-stack applications that are scalable, secure, and performance-optimized. My passion lies in solving complex problems and delivering robust solutions that create real-world impact for users and businesses.
        </p>

        <h3 className="text-3xl font-bold mb-4">Professional Skills</h3>
        <ul className="list-disc list-inside text-base text-gray-200 mb-4">
          <li>
            <span className="font-semibold text-yellow-200">Frontend:</span> Extensive experience with React.js, JavaScript, HTML, and CSS for building intuitive, responsive user interfaces.
          </li>
          <li>
            <span className="font-semibold text-yellow-200">Backend:</span> Proficient in Java, Spring Boot, Hibernate, and REST APIs, ensuring reliable business logic and system architecture.
          </li>
          <li>
            <span className="font-semibold text-yellow-200">Database:</span> Skilled in MySQL, managing complex data flows and optimizing queries for high performance.
          </li>
          <li>
            <span className="font-semibold text-yellow-200">Workflow & Tools:</span> Git, Maven, Postman, Selenium, JUnit, JMeter, microservices, containerization, and API integration.
          </li>
          <li>
            Fast learner, team player, and always eager to explore new tools and technologies.
          </li>
        </ul>

        <h3 className="text-3xl font-bold mb-4">Education</h3>
        <ul className="list-disc list-inside text-base text-gray-200 mb-4">
          <li>
            <span className="font-semibold text-yellow-200">B.E. in Computer Science</span> from JSPM Imperial College of engineering and research, Wagholi, Pune. Developed a strong foundation in software engineering, full stack development, and system design. Worked on practical projects and collaborative software development initiatives.
          </li>
          <li>
            <span className="font-semibold text-yellow-200">HSC</span> from Narayana Junior College, Hyderabad, focusing on science and mathematics, which further fueled my interest in technology and programming.
          </li>
          <li>
            <span className="font-semibold text-yellow-200">SSC</span> under the Maharashtra State Board (Latur Divisional Board), where I built the core values of discipline, problem-solving, and consistent learning.
          </li>
        </ul>

        <h3 className="text-3xl font-bold mb-4">Certifications & Training</h3>
        <ul className="list-disc list-inside text-base text-gray-200 mb-4">
          <li>
            Completed <span className="font-semibold text-yellow-200">Full Stack Java Development training</span> at Fortune Cloud Technologies , Pune. Gained industry-level experience with Java, Spring Boot, Hibernate, React.js, and REST APIs.
          </li>
          <li>
            Web Development Scholar Internship with <span className="font-semibold text-yellow-200">Twowaits Technologies</span>, working on live development projects and gaining experience in real-world deployment, testing, and collaboration.
          </li>
        </ul>
      </div>
    </div>
  );
}
