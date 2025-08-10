import React, { useState } from 'react';

const curriculumData = [
  {
    title: "Introduction to HTML",
    content:
      "Learn the basics of web development, including the structure and components of a web page. Understand how HTML is used to create the content of web pages.",
  },
  {
    title: "Styling the Web with CSS",
    content:
      "Understand the fundamentals of CSS. Learn how to style and layout web pages with various properties and techniques.",
  },
  {
    title: "Modern Styling with Tailwind CSS & Bootstrap",
    content:
      "Learn utility-first styling using Tailwind CSS and explore responsive design with Bootstrap.",
  },
  {
    title: "JavaScript Basics",
    content:
      "Start with the basics of JavaScript including variables, functions, loops, and DOM manipulation.",
  },
  {
    title: "Mastering Advanced JavaScript ES6+",
    content:
      "Deep dive into ES6+ features like arrow functions, destructuring, async/await, promises, and modules.",
  },
  {
    title: "Introduction to React",
    content:
      "Get started with React – learn about components, JSX, props, state, and building interactive UIs.",
  },
];

const Cardsinfor = () => {
  const [openIndex, setOpenIndex] = useState(0);

  const toggle = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-10">
      <h1 className="text-4xl font-bold text-blue-900 mb-6">Course Curriculum</h1>
      {curriculumData.map((item, index) => (
        <div
          key={index}
          className="border-2 border-blue-900 bg-blue-50 mb-4 rounded transition-all"
        >
          <button
            onClick={() => toggle(index)}
            className="w-full flex justify-between items-center px-6 py-4 text-left"
          >
            <h2 className="text-xl font-semibold text-blue-900">{item.title}</h2>
            <span className="text-blue-900 text-2xl transform transition-transform duration-200">
              {openIndex === index ? '▲' : '▼'}
            </span>
          </button>
          {openIndex === index && (
            <div className="px-6 pb-4 text-blue-900">
              <p>{item.content}</p>
            </div>
          )}
        </div>
      ))}
    </div>
  );
};

export default Cardsinfor;
