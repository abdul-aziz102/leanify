// src/pages/Contactus.jsx
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const Contactus = () => {
  const [data, setData] = useState({
    name: '',
    email: '',
    number: '',
    description: '',
  });

  const navigate = useNavigate();

  const handleChange = (e) => {
    setData({ ...data, [e.target.name]: e.target.value });
  };
const handleSubmit = async (e) => {
  e.preventDefault();

  try {
    const res = await axios.post("http://localhost:3000/api/contactus/contact", data); // ✅ await + res
    alert(res.data.message || 'Contact Submitted Successfully!');
    navigate('/');
  } catch (error) {
    console.log("❌ Contact error:", error.response?.data || error.message); // ✅ Log error
    alert(error.response?.data?.message || 'Something went wrong!');
  }
};

  return (
    <div className="min-h-screen  py-10">
      <h1 className="text-4xl font-bold text-center text-black mt-10 mb-10">Contact Us</h1>

      <div className="w-11/12 md:w-4/5 mx-auto bg-white rounded-lg shadow-2xl flex flex-col md:flex-row overflow-hidden">
        {/* Left Side */}
        <div className="md:w-1/2 bg-gray-200 flex flex-col justify-center items-center p-8 space-y-4">
          <h2 className="text-2xl font-bold text-center text-gray-800">Abdul Rehman</h2>
          <p className="text-gray-700">Email: rehman123@gmail.com</p>
          <p className="text-gray-700">No: +923001234567</p>
          <a
            href="https://wa.me/923001234567"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-green-500 text-white px-6 py-2 rounded-full hover:bg-green-600 transition"
          >
            Chat on WhatsApp
          </a>
        </div>

        {/* Right Side - Form */}
        <div className="md:w-1/2 p-8">
          <form className="space-y-6" onSubmit={handleSubmit}>
            <div>
              <label className="block text-gray-700 font-semibold mb-1">Your Name</label>
              <input
                type="text"
                name="name"
                value={data.name}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-md"
                placeholder="Enter your name"
              />
            </div>
            <div>
              <label className="block text-gray-700 font-semibold mb-1">Email</label>
              <input
                type="email"
                name="email"
                value={data.email}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-md"
                placeholder="Enter your email"
              />
            </div>
            <div>
              <label className="block text-gray-700 font-semibold mb-1">Phone Number</label>
              <input
                type="text"
                name="number"
                value={data.number}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-md"
                placeholder="Enter your number"
              />
            </div>
            <div>
              <label className="block text-gray-700 font-semibold mb-1">Message</label>
              <textarea
                name="description"
                rows="4"
                value={data.description}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-md"
                placeholder="Write your message"
              />
            </div>
            <button
              type="submit"
              className="w-full bg-blue-800 text-white py-2 px-4 rounded hover:bg-blue-900 transition"
            >
              Send Message
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Contactus;
