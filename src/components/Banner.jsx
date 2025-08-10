import React from 'react'
import { Link } from 'react-router-dom'

const Banner = () => {
  return (
    <div className="min-h-screen pt-20 px-6 md:px-10 lg:px-20 bg-white flex items-center">
      <div className="max-w-7xl mx-auto flex flex-col-reverse lg:flex-row items-center justify-between gap-10">
        
        {/* Left Text Content */}
        <div className="flex-1 text-center lg:text-left">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-blue-900 leading-tight">
            Ab Hoga <br />
            <span className="text-black">UpSkill Pakistan</span>
          </h1>
          <p className="mt-4 text-gray-900 text-base sm:text-lg leading-relaxed">
            Embark on a transformative journey with Learnify Academy, uplifting Pakistan's potential through comprehensive upskilling.
          </p>
          <Link to="/courses">
            <button className="mt-6 bg-blue-800 hover:bg-blue-900 text-white px-6 py-3 rounded-full transition duration-300">
              Learn More
            </button>
          </Link>
        </div>

        {/* Right Image Content */}
        <div className="flex-1 flex justify-center">
          <img
            src="https://learnifyacademy.pk/_next/image?url=%2F_next%2Fstatic%2Fmedia%2Fhero.c7e4fa9d.webp&w=1080&q=75"
            alt="Learnify Banner"
            className="w-full max-w-md sm:max-w-lg h-auto"
          />
        </div>
      </div>
    </div>
  )
}

export default Banner
