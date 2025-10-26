import { Link, useLocation } from "react-router-dom";
import { FaHome, FaCalendarAlt, FaUserMd, FaList } from "react-icons/fa";

const Sidebar = () => {
  const location = useLocation();

  const linkStyle = (path) =>
    `flex items-center gap-3 p-2 rounded hover:bg-blue-100 ${
      location.pathname === path ? "text-blue-600 font-semibold" : "text-gray-700"
    }`;

  return (
    <aside className="h-screen w-64 bg-white shadow-md p-6 space-y-6">
      <h1 className="text-2xl font-bold text-blue-600">
        FixKart<span className="text-black ml-2">Admin</span>
      </h1>
      <nav className="space-y-4">
        <Link to="admin/" className={linkStyle("/")}>
          <FaHome />
          Dashboard
        </Link>
        <Link to="/admin/bookings" className={linkStyle("/appointments")}>
          <FaCalendarAlt />
          Bookings
        </Link>
        <Link to="admin/add" className={linkStyle("/add")}>
          <FaUserMd />
          Add Employee
        </Link>
        <Link to="admin/list" className={linkStyle("list")}>
          <FaList />
          Employee List
        </Link>
      </nav>
    </aside>
  );
};

export default Sidebar;
