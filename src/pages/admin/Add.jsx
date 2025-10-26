import React, { useState } from 'react';

const Add = () => {
  const [image, setImage] = useState(null);

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) setImage(URL.createObjectURL(file));
  };

  return (
    <div className="p-8 bg-gray-50 min-h-screen">
      <h2 className="text-3xl font-bold mb-8">Add Employee</h2>

      <div className="bg-white p-8 rounded-xl shadow-lg max-w-5xl mx-auto">
        {/* Top Section: Image Upload */}
        <div className="flex flex-col items-center">
          <div className="w-32 h-32 rounded-full bg-gray-200 overflow-hidden shadow">
            {image ? (
              <img src={image} alt="Doctor" className="w-full h-full object-cover" />
            ) : (
              <svg
                className="w-16 h-16 text-gray-400 mx-auto mt-8"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118A7.5 7.5 0 0112 15.75a7.5 7.5 0 017.5 4.368"
                />
              </svg>
            )}
          </div>
          <label className="mt-3 text-blue-600 text-sm cursor-pointer hover:underline">
            Upload picture
            <input
              type="file"
              accept="image/*"
              className="hidden"
              onChange={handleImageChange}
            />
          </label>
        </div>

        {/* Form Section */}
        <form className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm text-gray-700 mb-1">Name</label>
            <input
              type="text"
              placeholder="Employee name"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-sm text-gray-700 mb-1">Service</label>
            <select className="w-full px-4 py-2 border border-gray-300 rounded-lg bg-white focus:ring-2 focus:ring-blue-500 focus:outline-none">
              <option>Electrician</option>
              <option>AC Mechanic</option>
              <option>Delivery </option>
              <option>Painter </option>
              <option>Cleaner </option>
              <option>Plumber </option>
            </select>
          </div>

          <div>
            <label className="block text-sm text-gray-700 mb-1">ID</label>
            <input
              type="email"
              placeholder="Employee Id"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-sm text-gray-700 mb-1">Qualification</label>
            <input
              type="text"
              placeholder="Qualification"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-sm text-gray-700 mb-1">Mobile Number</label>
            <input
              type="Number"
              placeholder="Number"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-sm text-gray-700 mb-1">Experience</label>
            <select className="w-full px-4 py-2 border border-gray-300 rounded-lg bg-white focus:ring-2 focus:ring-blue-500 focus:outline-none">
              <option>1 Year</option>
              <option>2 Years</option>
              <option>5+ Years</option>
            </select>
          </div>

          <div>
            <label className="block text-sm text-gray-700 mb-1">Work Charge</label>
            <input
              type="text"
              placeholder="Charge in ₹"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-sm text-gray-700 mb-1">Address 1</label>
            <input
              type="text"
              placeholder="Street / Area"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-sm text-gray-700 mb-1">Address 2</label>
            <input
              type="text"
              placeholder="City / State"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
            />
          </div>
        </form>

        {/* Submit Button */}
        <div className="mt-8 text-center">
          <button className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition font-medium">
            Submit
          </button>
        </div>
      </div>
    </div>
  );
};

export default Add;
