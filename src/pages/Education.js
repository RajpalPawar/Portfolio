import React from 'react';

const education = [
  {
    qualification: 'Bachelor of Engineering (BE) Computer Science',
    board: 'JSPM Imperial College of engineering and Research wagholi pune.',
    year: 'AUG/2023',
    marks: '8.35 CGPA'
  },
  {
    qualification: 'Higher Secondary Certificate (HSC)',
    board: 'Narayana Junior College, Hyderabad.',
    year: 'MAY/2019',
    marks: '84.5%'
  },
  {
    qualification: 'Secondary School Certificate (SSC)',
    board: 'Maharashtra State Board, Latur Divisional Board',
    year: 'JUN/2017',
    marks: '77.20%'
  }
];

export default function Education() {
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
      <div className="p-6 max-w-3xl w-full mx-auto text-white">
        <h2 className="text-3xl font-bold mb-6 text-center">Academics</h2>
        
          
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-[#232427]">
                <th className="p-2">Qualification</th>
                <th className="p-2">Board/University</th>
                <th className="p-2">Year of Passing</th>
                <th className="p-2">Marks Obtained</th>
              </tr>
            </thead>
            <tbody>
              {education.map((edu, idx) => (
                <tr key={idx} className="border-b border-gray-700">
                  <td className="p-2">{edu.qualification}</td>
                  <td className="p-2">{edu.board}</td>
                  <td className="p-2">{edu.year}</td>
                  <td className="p-2">{edu.marks}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <h2 className="text-2xl font-semibold text-white-300 mt-8 mb-2 text-center">
          Growth Mindset & Continuous Improvement
        </h2>
       
        <p className="text-base text-gray-200 mb-4 text-center">
          Education has been the cornerstone of my journey — not just a path to earn degrees, but a means to evolve as a thinker, problem-solver, and innovator. From classroom concepts to hands-on coding, every step has deepened my curiosity and built my confidence. I believe that true success is rooted in a growth mindset — the ability to learn, unlearn, and relearn. Whether it’s mastering a new framework or tackling a complex bug, I see every challenge as a chance to grow. My academic experiences have taught me discipline, persistence, and most importantly, the value of continuous learning — qualities I carry forward into every project I undertake.
        </p>
      </div>
    </div>
  );
}
