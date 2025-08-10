import React from 'react';

const Information = () => {
  return (
    <div className="w-full  flex flex-col md:flex-row  p-6 gap-8">
      {/* Left Section */}
      <div className="md:w-1/2 flex flex-col justify-center ml-20">
        <h1 className="text-2xl font-bold text-gray-800">Information</h1>
        <h2 className="text-4xl font-bold text-blue-900 my-2">Learning Objective</h2>
        <ul className="text-gray-700 list-disc ml-5 space-y-2 mt-4">
          <li>Understand the architecture and components of the MERN stack</li>
          <li>Develop and deploy server-side applications with Node.js and Express</li>
          <li>Design and implement RESTful APIs</li>
          <li>Build responsive and interactive front-end applications using React</li>
          <li>Integrate MongoDB for database management</li>
          <li>Ensure application security and performance optimization</li>
        </ul>
      </div>

      {/* Right Section */}
      <div className="md:w-1/2 flex flex-col justify-center items-start">
        <h2 className="text-4xl font-bold text-blue-900 mb-4">Stack</h2>
        <div className="flex flex-wrap gap-3">
          {[
            'React.js', 'Node.js', 'Express.js', 'MongoDB', 'REST APIs',
            'Tailwind CSS', 'Bootstrap', 'Git', 'GitHub',
            'Netlify', 'Vercel', 'Postman',
          ].map((tech, i) => (
            <button
              key={i}
              className="px-4 py-2 bg-blue-100 text-blue-700 border border-blue-500 rounded-md hover:bg-blue-500 hover:text-white transition-all duration-300"
            >
              {tech}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Information;
