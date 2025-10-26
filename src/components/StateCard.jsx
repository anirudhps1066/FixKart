const StatCard = ({ icon, label, value }) => {
    return (
      <div className="bg-white shadow rounded-xl p-5 flex items-center space-x-4">
        <div className="text-blue-600 text-3xl">{icon}</div>
        <div>
          <div className="text-gray-600 text-sm">{label}</div>
          <div className="text-xl font-bold">{value}</div>
        </div>
      </div>
    );
  };
  
  export default StatCard;
  