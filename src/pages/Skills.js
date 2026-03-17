import React from 'react';

export default function Skills() {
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
      <div className="p-6 max-w-4xl w-full mx-auto text-white">
        <h2 className="text-3xl font-bold mb-6">Skills</h2>

        <h3 className="text-2xl font-semibold text-yellow-300 mt-6 mb-2">Frontend Development</h3>
        <p className="text-base text-gray-200 mb-4">
          I specialize in building modern, responsive, and visually appealing user interfaces using <span className="font-semibold text-yellow-200">HTML5, JavaScript, and React.js</span>. I have experience in implementing component-based architecture, managing application state with React hooks, and optimizing frontend performance through lazy loading and dynamic rendering. I also utilize Tailwind CSS and custom utility classes to deliver elegant, mobile-friendly designs that align with industry UI/UX standards. I'm comfortable integrating APIs into frontend components and handling complex user interactions.
        </p>

        <h3 className="text-2xl font-semibold text-yellow-300 mt-6 mb-2">Backend Development</h3>
        <p className="text-base text-gray-200 mb-4">
          My backend expertise centers around <span className="font-semibold text-yellow-200">Java and the Spring ecosystem</span>, including Spring Boot, Spring MVC, and Spring Data JPA. I build RESTful APIs, manage business logic, and enforce layered architecture to keep services modular and testable. I follow clean code practices and have implemented features such as authentication/authorization, file handling, email triggers, logging, and role-based access control. Using Hibernate and JPA, I efficiently handle persistence layers and database interaction. I also have a working understanding of Microservices Architecture, enabling me to build distributed systems with API gateway and service registry configurations.
        </p>

        <h3 className="text-2xl font-semibold text-yellow-300 mt-6 mb-2">Database & Data Handling</h3>
        <p className="text-base text-gray-200 mb-4">
          I am proficient in both <span className="font-semibold text-yellow-200">MySQL</span>, with strong knowledge of schema design, query optimization, joins, views, stored procedures, and indexing. I manage database connections securely using Spring Boot configurations and environment-based profiles. I follow best practices for data validation, normalization, and transaction handling, ensuring data consistency and integrity across services.
        </p>

        <h3 className="text-2xl font-semibold text-yellow-300 mt-6 mb-2">Soft Skills & Professional Qualities</h3>
        <p className="text-base text-gray-200 mb-4">
          I am a quick learner, adaptable to new technologies, and passionate about clean, scalable code. I communicate well within cross-functional teams and value collaboration, code reviews, and constructive feedback. I focus on solving problems with a user-first approach and delivering features that align with business goals and client expectations.
        </p>
      </div>
    </div>
  );
}
