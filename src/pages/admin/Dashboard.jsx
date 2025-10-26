import { FaUserMd, FaCalendarAlt, FaUser, FaArrowRight } from "react-icons/fa";
import StatCard from "../../components/StateCard";
import { useState } from "react";
import { FaCheckCircle, FaTimesCircle } from "react-icons/fa";

const LatestBooking = () => {
  const [bookings, setBookings] = useState([
    {
      id: 1,
      name: "Anirudh",
      avatar: "https://avatars.githubusercontent.com/u/7321733?v=4",
      date: "9 May 2025",
      address: "Kochi, Kerala",
      mobile: "+91 9876543210",
      service: "Plumber",
      status: "",
    },
    {
      id: 2,
      name: "Divya",
      avatar: "https://i.pravatar.cc/150?img=45",
      date: "10 May 2025",
      address: "Trivandrum, Kerala",
      mobile: "+91 9123456780",
      service: "Cleaning",
      status: "",
    },
    {
      id: 3,
      name: "Ravi",
      avatar: "https://i.pravatar.cc/150?img=12",
      date: "11 May 2025",
      address: "Calicut, Kerala",
      mobile: "+91 9012345678",
      service: "Electrician",
      status: "",
    },
  ]);

  const updateStatus = (id, newStatus) => {
    setBookings((prev) =>
      prev.map((b) => (b.id === id ? { ...b, status: newStatus } : b))
    );
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-4">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2 text-lg font-semibold">
          <FaArrowRight className="text-purple-500" />
          Latest Bookings
        </div>
      </div>

      <div className="space-y-4">
        {bookings.map((booking) => (
          <div
            key={booking.id}
            className="flex items-center justify-between border rounded-lg p-4 bg-gray-50"
          >
            <div className="flex items-center gap-4">
              <img
                src={booking.avatar}
                alt="avatar"
                className="w-12 h-12 rounded-full"
              />
              <div>
                <p className="font-medium">{booking.name}</p>
                <p className="text-sm text-gray-500">
                  Booking on {booking.date}
                </p>
                <p className="text-sm text-gray-500">{booking.service}</p>
                <p className="text-sm text-gray-500">{booking.address}</p>
                <p className="text-sm text-gray-500">{booking.mobile}</p>
                {booking.status && (
                  <p
                    className={`text-sm mt-1 ${
                      booking.status === "Accepted"
                        ? "text-green-600"
                        : "text-red-600"
                    }`}
                  >
                    {booking.status}
                  </p>
                )}
              </div>
            </div>

            {!booking.status && (
              <div className="flex gap-2">
                <button
                  onClick={() => updateStatus(booking.id, "Rejected")}
                  className="text-red-600 bg-red-100 rounded-full p-2 hover:bg-red-200"
                >
                  <FaTimesCircle />
                </button>
                <button
                  onClick={() => updateStatus(booking.id, "Accepted")}
                  className="text-green-600 bg-green-100 rounded-full p-2 hover:bg-green-200"
                >
                  <FaCheckCircle />
                </button>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

const Dashboard = () => {
  return (
    <div className="p-6 space-y-8">
      <h2 className="text-2xl font-semibold">Dashboard Panel</h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <StatCard icon={<FaUserMd />} label="Employees" value={12} />
        <StatCard icon={<FaCalendarAlt />} label="Bookings" value={340} />
        <StatCard icon={<FaUser />} label="Clients" value={205} />
      </div>

      <LatestBooking />
    </div>
  );
};

export default Dashboard;
