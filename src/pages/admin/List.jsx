import React from "react";

const doctors = [
  {
    id: "102",
    name: "Sajith M",
    specialty: "Painter",
    mobile: "+91 9876543210",
    available: true,
    image: "https://res.cloudinary.com/urbanclap/image/upload/t_high_res_template/w_128,dpr_4,fl_progressive:steep,q_auto:low,f_auto,c_limit/images/supply/customer-app-supply/1727776714128-a28056.jpeg", // Replace with actual image
  },
  {
    id: "104",
    name: "Monica",
    specialty: "Chef",
    mobile: "+91 9123456789",
    available: false,
    image: "https://res.cloudinary.com/urbanclap/image/upload/t_high_res_template/w_96,dpr_4,fl_progressive:steep,q_auto:low,f_auto,c_limit/images/growth/luminosity/1738313713066-48fc38.jpeg", // Replace with actual image
  },
];

const List = () => {
  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <h2 className="text-xl font-semibold mb-4">All Employees</h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-3">
        {doctors.map((doctor, index) => (
          <div
            key={index}
            className="bg-white hover:bg-gray-100 shadow-md rounded-xl overflow-hidden w-72 transition-colors duration-300"
          >
            <img
              src={doctor.image}
              alt={doctor.name}
              className="w-full h-56 object-cover"
            />
            <div className="p-4">
              <h3 className="text-lg font-semibold text-gray-800">
                {doctor.name}
              </h3>
              <p className="text-gray-600 text-sm">{doctor.specialty}</p>
              <p className="text-gray-700 text-sm mt-2">
                <span className="font-medium">Employee ID:</span> {doctor.id}
              </p>
              <p className="text-gray-700 text-sm">
                <span className="font-medium">Mobile:</span> {doctor.mobile}
              </p>
              <div className="mt-3 flex items-center space-x-2">
                <input
                  type="checkbox"
                  checked={doctor.available}
                  readOnly
                  className="accent-green-600"
                />
                <label className="text-sm text-gray-700">Available</label>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default List;
