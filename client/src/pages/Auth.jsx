
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Eye, EyeOff, Mail, Lock, HeartPulse } from "lucide-react";

export default function Auth() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const [errors, setErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);
  const [success, setSuccess] = useState("");

  const validate = () => {
    const newErrors = {};

    if (!form.email.trim()) {
      newErrors.email = "Email address is required";
    } else if (
      !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.email.trim())
    ) {
      newErrors.email = "Please enter a valid email address";
    }

    if (!form.password) {
      newErrors.password = "Password is required";
    }

    return newErrors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm({ ...form, [name]: value });
    setErrors({ ...errors, [name]: "" });
    setSuccess("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const validationErrors = validate();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) return;

    const users = JSON.parse(localStorage.getItem("users") || "[]");

    const user = users.find(
      (u) =>
        u.email.toLowerCase() === form.email.trim().toLowerCase()
    );

    if (!user) {
      setErrors({
        email: "No account found with this email address",
      });
      return;
    }

    if (user.password !== form.password) {
      setErrors({
        password: "Incorrect password. Please try again",
      });
      return;
    }

    const loggedInUser = {
      name: user.name,
      email: user.email,
      phone: user.phone,
    };

    localStorage.setItem(
      "currentUser",
      JSON.stringify(loggedInUser)
    );

    setSuccess("Login successful!");

    setTimeout(() => {
      navigate("/");
    }, 1000);
  };

  const inputStyle = (field) =>
    `w-full rounded-xl border px-4 py-3.5 pl-12 outline-none transition ${
      errors[field]
        ? "border-red-400 focus:ring-2 focus:ring-red-100"
        : "border-gray-200 focus:border-[#087F6C] focus:ring-2 focus:ring-[#087F6C]/10"
    }`;

  return (
    <section className="min-h-screen bg-[#F5F8F5] px-4 py-12">
      <div className="mx-auto grid max-w-5xl overflow-hidden rounded-3xl bg-white shadow-xl md:grid-cols-2">

        {/* Left Side */}
        <div className="flex flex-col justify-center bg-[#102719] p-10 text-white md:p-14">
          <div className="mb-10 flex items-center gap-3">
            <div className="rounded-xl bg-[#C6F367] p-3 text-[#102719]">
              <HeartPulse size={27} />
            </div>
            <h2 className="text-2xl font-bold">CareSync</h2>
          </div>

          <p className="mb-4 text-sm font-semibold tracking-widest text-[#C6F367]">
            WELCOME BACK
          </p>

          <h1 className="text-4xl font-bold leading-tight">
            Your Health,
            <br />
            Our Priority.
          </h1>

          <p className="mt-5 leading-7 text-gray-300">
            Connect with trusted healthcare professionals
            and manage your appointments easily.
          </p>

          <div className="mt-12 grid grid-cols-2 gap-5">
            <div>
              <h3 className="text-3xl font-bold text-[#C6F367]">50+</h3>
              <p className="mt-1 text-sm text-gray-300">Expert Doctors</p>
            </div>

            <div>
              <h3 className="text-3xl font-bold text-[#C6F367]">10k+</h3>
              <p className="mt-1 text-sm text-gray-300">Happy Patients</p>
            </div>
          </div>
        </div>

        {/* Right Side */}
        <div className="flex flex-col justify-center p-8 md:p-14">
          <p className="text-xs font-bold tracking-widest text-[#087F6C]">
            LOGIN
          </p>

          <h2 className="mt-3 text-3xl font-bold text-[#102719]">
            Welcome Back!
          </h2>

          <p className="mt-2 text-sm text-gray-500">
            Login to continue to your CareSync account.
          </p>

          {success && (
            <p className="mt-5 rounded-lg bg-green-50 p-3 text-sm text-green-700">
              {success}
            </p>
          )}

          <form onSubmit={handleSubmit} noValidate className="mt-8 space-y-5">

            {/* Email */}
            <div>
              <label className="mb-2 block text-sm font-semibold text-[#102719]">
                Email Address
              </label>

              <div className="relative">
                <Mail
                  size={19}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                />

                <input
                  type="email"
                  name="email"
                  placeholder="Enter your email"
                  value={form.email}
                  onChange={handleChange}
                  className={inputStyle("email")}
                />
              </div>

              {errors.email && (
                <p className="mt-1.5 text-xs text-red-500">
                  {errors.email}
                </p>
              )}
            </div>

            {/* Password */}
            <div>
              <label className="mb-2 block text-sm font-semibold text-[#102719]">
                Password
              </label>

              <div className="relative">
                <Lock
                  size={19}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                />

                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  placeholder="Enter your password"
                  value={form.password}
                  onChange={handleChange}
                  className={inputStyle("password")}
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400"
                >
                  {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
                </button>
              </div>

              {errors.password && (
                <p className="mt-1.5 text-xs text-red-500">
                  {errors.password}
                </p>
              )}
            </div>

            <button
              type="submit"
              className="w-full rounded-xl bg-[#087F6C] py-4 font-bold text-white transition hover:bg-[#065F52]"
            >
              Login
            </button>
          </form>

          <p className="mt-7 text-center text-sm text-gray-500">
            Don't have an account?{" "}
            <Link
              to="/register"
              className="font-bold text-[#087F6C] hover:underline"
            >
              Register
            </Link>
          </p>
        </div>
      </div>
    </section>
  );
}
