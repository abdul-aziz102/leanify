import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
const Envol = () => {
  const [formData, setFormData] = useState({
    fullName: '',
    fatherName: '',
    phone: '',
    course: '',
    email: '',
    cnic: '',
  });

  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // API call ya backend ko bhejna ho to yahan karo
    try {
        const res = await axios.post("http://localhost:3000/api/enroll", formData);

        alert(res.data.message || 'Contact Submitted Successfully!') 
        navigate('/')    
    } catch (error) {
         console.error(error.response || error.message || error); 
        alert(error.response?.data?.message || 'Something went wrong!');
    }
  };

 
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
      <div className="bg-white p-8 rounded-2xl shadow-lg w-full max-w-lg">
        <h2 className="text-2xl font-bold mb-6 text-center text-blue-600">
          Enroll now and Start your learning journey
        </h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="text"
            name="fullName"
            placeholder="Full Name"
            value={formData.fullName}
            onChange={handleChange}
            className="w-full p-3 border rounded-xl"
            required
          />
          <input
            type="text"
            name="fatherName"
            placeholder="Father Name"
            value={formData.fatherName}
            onChange={handleChange}
            className="w-full p-3 border rounded-xl"
            required
          />
          <input
            type="tel"
            name="phone"
            placeholder="Phone Number"
            value={formData.phone}
            onChange={handleChange}
            className="w-full p-3 border rounded-xl"
            required
          />
          <input
            type="text"
            name="course"
            placeholder="Course"
            value={formData.course}
            onChange={handleChange}
            className="w-full p-3 border rounded-xl"
            required
          />
          <input
            type="email"
            name="email"
            placeholder="Email"
            value={formData.email}
            onChange={handleChange}
            className="w-full p-3 border rounded-xl"
            required
          />
          <input
            type="text"
            name="cnic"
            placeholder="CNIC (e.g. 12345-1234567-1)"
            value={formData.cnic}
            onChange={handleChange}
            className="w-full p-3 border rounded-xl"
            required
          />
          <div className="flex justify-between">
            <button
              type="submit"
              className="bg-blue-600 text-white px-6 py-2 rounded-xl hover:bg-blue-700"
            >
              Submit
            </button>
            <Link to="/">
            <button
              type="button"
              className="bg-gray-400  text-white px-6 py-2 rounded-xl hover:bg-gray-500"
            >
              Cancel
            </button>
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Envol;
