import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import CustomCursor from "./components/CustomCursor";

import Home from "./pages/Home";
import Doctors from "./pages/Doctors";
import Blog from "./pages/Blog";
import BlogDetails from "./pages/BlogDetails";
import DoctorDetails from "./pages/DoctorDetails";
import Appointment from "./pages/Appointment";
import Appointments from "./pages/Appointments";
import Auth from "./pages/Auth";
import Register from "./pages/Register";
import Contact from "./pages/Contact";

function App() {
  return (
    <>
      {/* Animated Mouse Circle */}
      <CustomCursor />

      {/* Navbar */}
      <Navbar />

      {/* Page Routes */}
      <Routes>
        <Route path="/" element={<Home />} />

        <Route path="/doctors" element={<Doctors />} />

        <Route path="/blog" element={<Blog />} />
        <Route path="/blog/:id" element={<BlogDetails />} />

        <Route path="/doctor/:id" element={<DoctorDetails />} />

        <Route path="/appointment" element={<Appointment />} />

        <Route path="/appointments" element={<Appointments />} />

        <Route path="/login" element={<Auth />} />

        <Route path="/register" element={<Register />} />

        <Route path="/contact" element={<Contact />} />
      </Routes>

      {/* Footer */}
      <Footer />
    </>
  );
}

export default App;