
import React from 'react';

const Grid = () => {
  const courses = [
    {
      image: "https://learnifyacademy.pk/_next/image?url=%2F_next%2Fstatic%2Fmedia%2FMERN-Course-Learnify-Academy.133f9c24.webp&w=1080&q=75",
      title: "Web Application Development",
      description: "Master the art of building robust, scalable web applications using the MERN stack.",
    },
    {
      image: "https://learnifyacademy.pk/_next/image?url=%2F_next%2Fstatic%2Fmedia%2FCIT-Course-Learnify-Academy.03e906d1.webp&w=1080&q=75",
      title: "Computer Information Technology",
      description: "Join our comprehensive 6-month CIT Course to gain essential skills in IT.",
    },
    {
      image: "https://learnifyacademy.pk/_next/image?url=%2F_next%2Fstatic%2Fmedia%2FGraphic-Designing-Course-Learnify-Academy.65817f4c.webp&w=1080&q=75",
      title: "Graphic Design",
      description: "Unlock your creative potential with our comprehensive Graphic Designing Course.",
    },
    {
      image: "https://learnifyacademy.pk/_next/image?url=%2F_next%2Fstatic%2Fmedia%2FDigital-Marketing-Course-Learnify-Academy.7d960e54.webp&w=1080&q=75",
      title: "Digital Marketing & SEO",
      description: "Elevate your digital marketing skills and entrepreneurial acumen with our.",
    },
    {
      image: "https://learnifyacademy.pk/_next/image?url=%2F_next%2Fstatic%2Fmedia%2FE-commerce-course-Learnify-Academy.988003a1.webp&w=1080&q=75",
      title: "E-Commerce",
      description: "Unlock the potential of online business with our 4-month e-commerce course.",
    },
  ];

  return (
    <div className='min-h-screen w-full  py-12'>
      {/* Heading Section */}
      <div className='max-w-2xl mx-auto text-center px-4 mb-12'>
        <h1 className='text-3xl font-bold mb-4'>Courses We Offer</h1>
        <p className='text-gray-600'>
          Explore a range of expertly crafted courses designed to enhance your skills and knowledge across various fields.
          Whether you're looking to advance in your career or learn something new, our courses provide the tools and insights you need to succeed.
        </p>
      </div>

      {/* Cards Grid */}
      <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto px-4'>
        {courses.slice(0, 3).map((course, index) => (
          <div 
            key={index} 
            className='bg-white rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300 flex flex-col h-full'
          >
            <div className='p-4'>
              <img 
                src={course.image} 
                alt={course.title} 
                className='w-full h-48 object-cover rounded-3xl'
              />
            </div>
            
            <div className='p-6 flex flex-col flex-grow'>
              <h2 className='text-xl font-bold mb-2'>{course.title}</h2>
              <p className='text-gray-600 mb-6 flex-grow'>{course.description}</p>
              <button className='mt-auto w-full bg-blue-800 hover:bg-blue-900 text-white font-medium py-2 px-4 rounded transition-colors duration-300'>
                View Details
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Last Row with 2 Cards Centered */}
      <div className='flex flex-wrap justify-center gap-8 mt-8 px-4'>
        {courses.slice(3).map((course, index) => (
          <div 
            key={index + 3} 
            className='bg-white rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300 flex flex-col h-full max-w-sm w-full'
          >
            <div className='p-4'>
              <img 
                src={course.image} 
                alt={course.title} 
                className='w-full h-48 object-cover rounded-3xl'
              />
            </div>
            
            <div className='p-6 flex flex-col flex-grow'>
              <h2 className='text-xl font-bold mb-2'>{course.title}</h2>
              <p className='text-gray-600 mb-6 flex-grow'>{course.description}</p>
              <button className='mt-auto w-full bg-blue-800 hover:bg-blue-900 text-white font-medium py-2 px-4 rounded transition-colors duration-300'>
                View Details
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Grid;
