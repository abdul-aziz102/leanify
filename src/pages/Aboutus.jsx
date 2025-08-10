import React from 'react';

const AboutUs = () => {
  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8 md:py-16">
      <div className="max-w-7xl mx-auto">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold text-gray-900 mb-6">About Learnify Academy</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Empowering the next generation of tech professionals through innovative education and practical skills.
          </p>
        </div>

        {/* Mission Section */}
        <div className="bg-white rounded-xl shadow-md overflow-hidden mb-16">
          <div className="md:flex">
            <div className="md:flex-shrink-0 md:w-1/2">
              <img 
                className="h-full w-full object-cover" 
                src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80" 
                alt="Students learning" 
              />
            </div>
            <div className="p-8 md:w-1/2">
              <h2 className="text-2xl font-bold text-gray-800 mb-4">Our Mission</h2>
              <p className="text-gray-600 mb-6">
                At Learnify Academy, we're committed to bridging the gap between academic knowledge and industry requirements. 
                Our mission is to provide accessible, high-quality education that equips students with the skills needed to thrive 
                in today's competitive tech landscape.
              </p>
              <p className="text-gray-600">
                We believe in learning by doing, which is why all our courses emphasize hands-on projects and real-world applications.
              </p>
            </div>
          </div>
        </div>

        {/* Values Section */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">Our Core Values</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow">
              <div className="text-blue-600 text-4xl mb-4">💡</div>
              <h3 className="text-xl font-semibold mb-3">Innovation</h3>
              <p className="text-gray-600">
                We constantly update our curriculum to reflect the latest industry trends and technologies.
              </p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow">
              <div className="text-blue-600 text-4xl mb-4">👩‍🎓</div>
              <h3 className="text-xl font-semibold mb-3">Student Success</h3>
              <p className="text-gray-600">
                Your achievements are our top priority. We provide personalized support to help you reach your goals.
              </p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow">
              <div className="text-blue-600 text-4xl mb-4">🌍</div>
              <h3 className="text-xl font-semibold mb-3">Accessibility</h3>
              <p className="text-gray-600">
                Quality education should be available to everyone, regardless of background or location.
              </p>
            </div>
          </div>
        </div>

        {/* Team Section */}
       
        {/* CTA Section */}
        <div className="bg-blue-700 rounded-xl p-8 text-center">
          <h2 className="text-2xl font-bold text-white mb-4">Ready to start your learning journey?</h2>
          <p className="text-blue-100 mb-6 max-w-2xl mx-auto">
            Join thousands of students who have transformed their careers with our courses.
          </p>
          <button className="bg-white text-blue-700 font-bold py-3 px-8 rounded-full hover:bg-blue-50 transition-colors">
            Explore Courses
          </button>
        </div>
      </div>
    </div>
  );
};

export default AboutUs;