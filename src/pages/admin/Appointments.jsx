const Appointments = () => {
  const appointments = [
    {
      id: 0,
      name: "Anirudh",
      avatar: "https://avatars.githubusercontent.com/u/7321733?v=4",
      payment: "CASH",
      service: "Cleaning",
      employeeId: "EMP1001",
      dateTime: "5 Oct 2024, 11:00 AM",
      fees: "$40",
      status: "Completed",
    },
    {
      id: 1,
      name: "Vinayak Ajith",
      avatar: "https://i.pravatar.cc/150?img=32",
      payment: "ONLINE",
      service: "AC Service and Cleaning",
      employeeId: "EMP1002",
      dateTime: "6 Oct 2024, 9:00 AM",
      fees: "$55",
      status: "Completed",
    },
    {
      id: 2,
      name: "Anand",
      avatar: "https://i.pravatar.cc/150?img=17",
      payment: "CASH",
      service: "Plumber",
      employeeId: "EMP1003",
      dateTime: "7 Oct 2024, 3:00 PM",
      fees: "$30",
      status: "Completed",
    },
    {
      id: 3,
      name: "Joel Biju",
      avatar: "https://i.pravatar.cc/150?img=23",
      payment: "ONLINE",
      service: "Delivery",
      employeeId: "EMP1004",
      dateTime: "8 Oct 2024, 10:30 AM",
      fees: "$75",
      status: "Completed",
    },
    {
      id: 4,
      name: "Sarath Mohan",
      avatar: "https://i.pravatar.cc/150?img=11",
      payment: "CASH",
      service: "Electrician",
      employeeId: "EMP1005",
      dateTime: "9 Oct 2024, 2:00 PM",
      fees: "$60",
      status: "Completed",
    },
  ];

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <h2 className="text-xl font-semibold mb-4">All Bookings</h2>

      <div className="overflow-x-auto">
        <table className="min-w-full bg-white shadow-md rounded-lg overflow-hidden">
          <thead className="bg-gray-100 text-gray-700">
            <tr>
              <th className="py-3 px-4 text-left">#</th>
              <th className="py-3 px-4 text-left">Client</th>
              <th className="py-3 px-4 text-left">Payment</th>
              <th className="py-3 px-4 text-left">Service</th>
              <th className="py-3 px-4 text-left">Employee ID</th>
              <th className="py-3 px-4 text-left">Date & Time</th>
              <th className="py-3 px-4 text-left">Fees</th>
              <th className="py-3 px-4 text-left">Action</th>
            </tr>
          </thead>
          <tbody>
            {appointments.map((a, i) => (
              <tr key={a.id} className="border-t text-sm hover:bg-gray-50">
                <td className="py-3 px-4">{i}</td>
                <td className="py-3 px-4 flex items-center gap-2">
                  <img src={a.avatar} alt="avatar" className="w-8 h-8 rounded-full" />
                  {a.name}
                </td>
                <td className="py-3 px-4">
                  <span className="px-2 py-1 text-xs font-semibold border rounded-full text-purple-600 border-purple-300">
                    {a.payment}
                  </span>
                </td>
                <td className="py-3 px-4">{a.service}</td>
                <td className="py-3 px-4">{a.employeeId}</td>
                <td className="py-3 px-4">{a.dateTime}</td>
                <td className="py-3 px-4">{a.fees}</td>
                <td className="py-3 px-4 text-green-600 font-medium">{a.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Appointments;
