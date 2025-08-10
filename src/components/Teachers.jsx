import React from 'react';

const About = () => {
  const teachers = [
    {
      image: "aziz.jpg",
      name: "Sir Abdul Aziz",
      about: "Expert in web development with 10+ years of teaching experience.",
    },
    {
      image: "rehman.jpg",
      name: "Sir Abdul Rehman",
      about: "Graphic design specialist who loves helping students grow creatively.",
    },
    {
      image: "",
      name: "Sir Ali",
      about: "Teaches Python and AI with practical, real-world projects.",
    },
  ];

  return (
    <div className="h-full py-36 px-4">
      {/* Heading and Paragraph */}
      <div className="max-w-3xl mx-auto text-center mb-10">
        <h1 className="text-4xl font-bold mb-4">Our Teachers</h1>
        <p className="text-gray-700">
          Welcome to our academy! We offer professional courses guided by experienced instructors who are passionate about teaching and helping students succeed in the modern tech world.
        </p>
      </div>

      {/* Teacher Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
        {teachers.map((teacher, index) => (
          <div key={index} className="bg-white rounded-lg shadow-md p-6 text-center">
            <img
              src={teacher.image}
              alt={teacher.name}
              className="w-24 h-24 rounded-full mx-auto object-cover mb-4"
            />
            <h3 className="text-xl font-semibold">{teacher.name}</h3>
            <p className="text-gray-600 mt-2">{teacher.about}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default About;
