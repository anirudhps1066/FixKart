import React from 'react'
import Navbar from './components/Navbar'
import { Routes, Route , useLocation} from 'react-router-dom'
import Home from './pages/Home'

import Login from './pages/Login'
import About from './pages/About'
import Contact from './pages/Contact'
import Appointment from './pages/Appointment'
import MyAppointments from './pages/MyAppointments'
import MyProfile from './pages/MyProfile'
import Footer from './components/Footer'
import Header2 from './components/Header2'
import Sidebar from './components/Sidebar'
import Dashboard from './pages/admin/Dashboard'
import Appointments from './pages/admin/Appointments'
import Add from './pages/admin/Add'
import List from './pages/admin/List'

const App = () => {
  const location = useLocation();
  const isAdminRoute = location.pathname.startsWith("/admin");

  return (
    <div className={isAdminRoute ? "" : "mx-4 sm:mx-[10%]"}>
      {/* Show Navbar & Footer only for client routes */}
      {!isAdminRoute && <Navbar />}

      {isAdminRoute ? (
        // Admin Layout
        <div className="flex">
          <Sidebar />
          <div className="flex-1 bg-gray-50 min-h-screen">
            <Header2 />
            <Routes>
              <Route path="/admin" element={<Dashboard />} />
              <Route path="/admin/bookings" element={<Appointments />} />
              <Route path="/admin/add" element={<Add />} />
              <Route path="/admin/list" element={<List />} />
            </Routes>
          </div>
        </div>
      ) : (
        // Client Routes
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/:docId" element={<Appointment />} />
          <Route path="/booked-services" element={<MyAppointments />} />
          <Route path="/profile" element={<MyProfile />} />
        </Routes>
      )}

      {!isAdminRoute && <Footer />}
    </div>
  );
};

export default App;