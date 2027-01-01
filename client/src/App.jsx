import { Routes, Route, useLocation } from "react-router-dom";

// Main Components
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import CustomCursor from "./components/CustomCursor";

// Patient Pages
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

// Doctor Pages
import DoctorProfile from "./pages/DoctorProfile";
import DoctorAppointments from "./pages/DoctorAppointments";

// Super Admin Components
import SuperAdminLayout from "../src/components/admincomponent/SuperAdminLayout";

// Super Admin Pages
import SuperAdminDashboard from "../src/pages/adminpages/SuperAdminDashboard";
import ManageDoctors from "../src/pages/adminpages/ManageDoctors";
import ManagePatients from "../src/pages/adminpages/ManagePatients";
import ManageAppointments from "../src/pages/adminpages/ManageAppointments";
import ManageCategories from "../src/pages/adminpages/ManageCategories";
import ManageSpecializations from "../src/pages/adminpages/ManageSpecializations";
import ManageSubscriptions from "../src/pages/adminpages/ManageSubscriptions";
import Payments from "../src/pages/adminpages/Payments";
import Reports from "../src/pages/adminpages/Reports";
import Reviews from "../src/pages/adminpages/Reviews";
import AdminNotifications from "../src/pages/adminpages/AdminNotifications";
import AdminSettings from "../src/pages/adminpages/AdminSettings";
import SuperAdminProfile from "./pages/SuperAdminProfile";

function App() {
  const { pathname } = useLocation();

  const isSuperAdmin = pathname.startsWith("/super-admin");

  return (
    <div className="min-h-screen flex flex-col bg-[#F5F6F8]">

      {/* Website Header */}
      {!isSuperAdmin && (
        <>
          <CustomCursor />
          <Navbar />
        </>
      )}

      <main className="flex-1 w-full">

        <Routes>

          {/* HOME */}
          <Route path="/" element={<Home />} />

          {/* PATIENT */}
          <Route path="/doctors" element={<Doctors />} />
          <Route path="/doctor/:id" element={<DoctorDetails />} />
          <Route path="/appointment" element={<Appointment />} />
          <Route path="/appointments" element={<Appointments />} />
          <Route path="/online-consult" element={<OnlineConsult />} />

          {/* BLOG */}
          <Route path="/blog" element={<Blog />} />
          <Route path="/blog/:id" element={<BlogDetails />} />

          {/* AUTH */}
          <Route path="/login" element={<Auth />} />
          <Route path="/register" element={<Register />} />

          {/* CONTACT */}
          <Route path="/contact" element={<Contact />} />

          {/* DOCTOR */}
          <Route path="/doctor-profile" element={<DoctorProfile />} />
          <Route
            path="/doctor-appointments"
            element={<DoctorAppointments />}
          />

          {/* SUPER ADMIN */}
          <Route path="/super-admin" element={<SuperAdminLayout />}>

            <Route index element={<SuperAdminDashboard />} />

            <Route path="doctors" element={<ManageDoctors />} />

            <Route path="patients" element={<ManagePatients />} />

            <Route path="appointments" element={<ManageAppointments />} />

            <Route path="categories" element={<ManageCategories />} />

            <Route
              path="specializations"
              element={<ManageSpecializations />}
            />

            <Route
              path="subscriptions"
              element={<ManageSubscriptions />}
            />

            <Route path="payments" element={<Payments />} />

            <Route path="reports" element={<Reports />} />

            <Route path="reviews" element={<Reviews />} />

            <Route
              path="notifications"
              element={<AdminNotifications />}
            />

            <Route path="settings" element={<AdminSettings />} />

          </Route>
          <Route path="profile" element={<SuperAdminProfile />} />

          {/* 404 */}
          <Route
            path="*"
            element={
              <div className="min-h-[60vh] flex items-center justify-center">
                <div className="text-center">
                  <h1 className="text-5xl font-bold text-[#102D22]">
                    404
                  </h1>

                  <p className="mt-3 text-gray-500">
                    Page not found
                  </p>
                </div>
              </div>
            }
          />

        </Routes>

      </main>

      {/* Website Footer */}
      {!isSuperAdmin && <Footer />}

    </div>
  );
}

export default App;