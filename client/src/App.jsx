import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import CustomCursor from "./components/CustomCursor";

// Pages
import Home from "./pages/Home";
import Doctors from "./pages/Doctors";
import DoctorDetails from "./pages/DoctorDetails";
import Appointment from "./pages/Appointment";
import Appointments from "./pages/Appointments";
import Auth from "./pages/Auth";
import Register from "./pages/Register";
import Contact from "./pages/Contact";
import OnlineConsult from "./pages/OnlineConsult";
import Blog from "./pages/Blog";
import BlogDetails from "./pages/BlogDetails";
import DoctorProfile from "./pages/DoctorProfile";
import DoctorAppointments from "./pages/DoctorAppointments";

function App() {
  return (
    <div className="min-h-screen flex flex-col bg-[#F5F6F8]">

      <CustomCursor />

      <Navbar />

      <main className="flex-1 w-full">
        <Routes>

          {/* Home */}
          <Route path="/" element={<Home />} />

          {/* Doctors */}
          <Route path="/doctors" element={<Doctors />} />
          <Route
            path="/doctor/:id"
            element={<DoctorDetails />}
          />

          {/* Appointments */}
          <Route
            path="/appointment"
            element={<Appointment />}
          />

          <Route
            path="/appointments"
            element={<Appointments />}
          />

          {/* Online Consultation */}
          <Route
            path="/online-consult"
            element={<OnlineConsult />}
          />

          {/* Blog */}
          <Route path="/blog" element={<Blog />} />

          <Route
            path="/blog/:id"
            element={<BlogDetails />}
          />

          {/* Authentication */}
          <Route path="/login" element={<Auth />} />

          <Route
            path="/register"
            element={<Register />}
          />

          {/* Contact */}
          <Route
            path="/contact"
            element={<Contact />}
          />

          {/* Doctor Profile */}
          <Route
            path="/doctor-profile"
            element={<DoctorProfile />}
          />

          {/* Doctor Appointment Management */}
          <Route
            path="/doctor-appointments"
            element={<DoctorAppointments />}
          />

        </Routes>
      </main>

      <Footer />

    </div>
  );
}

export default App;