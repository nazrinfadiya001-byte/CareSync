
import { Routes, Route } from "react-router-dom";


import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import CustomCursor from "./components/CustomCursor";


import Home from "./pages/Home";
import Doctors from "./pages/Doctors";
import OnlineConsult from "./pages/OnlineConsult";
import Appointments from "./pages/Appointments";
import Blog from "./pages/Blog";
import Contact from "./pages/Contact";
import Auth from "./pages/Auth";
import BlogDetails from "./pages/BlogDetails";
import DoctorDetails from "./pages/DoctorDetails";
import Appointment from "./pages/Appointment";


import Register from "./pages/Register";

import PatientProfile from "./pages/PatientProfile";
import DoctorProfile from "./pages/DoctorProfile";



function App() {
  return (
    <>
      <CustomCursor />

      <Navbar />

      <Routes>

        <Route path="/" element={<Home />} />


        <Route path="/doctors" element={<Doctors />} />
        <Route path="/appointments" element={<Appointments />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/blog/:id" element={<BlogDetails />} />
        <Route path="/contact" element={<Contact />} />

        <Route path="/login" element={<Auth />} />
        <Route path="/register" element={<Register />} />



        <Route path="/doctor/:id" element={<DoctorDetails />} />


        <Route
          path="/online-consult"
          element={<OnlineConsult />}
        />




        <Route path="/appointment" element={<Appointment />} />




        <Route path="/patientProfile" element={<PatientProfile />} />
        <Route path="/doctorProfile" element={<DoctorProfile />} />

        <Route
          path="/doctor-profile"
          element={<DoctorProfile />}
        />




      </Routes>

      <Footer />
    </>
  );
}

export default App;
