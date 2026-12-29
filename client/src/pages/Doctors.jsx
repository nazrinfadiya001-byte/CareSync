import { useEffect, useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";

import {
  Search,
  Star,
  CalendarDays,
  ArrowRight,
  SlidersHorizontal,
  Stethoscope,
  IndianRupee,
} from "lucide-react";

import { doctors } from "../data";

export default function Doctors() {
  const [searchParams, setSearchParams] = useSearchParams();

  const [selectedCategory, setSelectedCategory] = useState(
    searchParams.get("category") || "All"
  );

  const [selectedSpecialty, setSelectedSpecialty] = useState("All");
  const [searchTerm, setSearchTerm] = useState("");
  const [sortBy, setSortBy] = useState("default");

  // Update category when URL changes
  useEffect(() => {
    const categoryFromURL = searchParams.get("category") || "All";

    setSelectedCategory(categoryFromURL);
    setSelectedSpecialty("All");
  }, [searchParams]);

  // Get available categories
  const categories = useMemo(() => {
    return [
      "All",
      ...new Set(doctors.map((doctor) => doctor.category).filter(Boolean)),
    ];
  }, []);

  // IMPORTANT:
  // Specializations are generated only from the selected category.
  const specializations = useMemo(() => {
    const categoryDoctors =
      selectedCategory === "All"
        ? doctors
        : doctors.filter(
            (doctor) => doctor.category === selectedCategory
          );

    return [
      "All",
      ...new Set(
        categoryDoctors
          .map((doctor) => doctor.specialty)
          .filter(Boolean)
      ),
    ];
  }, [selectedCategory]);

  // Filter doctors
  const filteredDoctors = useMemo(() => {
    let result = doctors.filter((doctor) => {
      const matchesCategory =
        selectedCategory === "All" ||
        doctor.category === selectedCategory;

      const matchesSpecialty =
        selectedSpecialty === "All" ||
        doctor.specialty === selectedSpecialty;

      const matchesSearch =
        doctor.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        doctor.specialty?.toLowerCase().includes(searchTerm.toLowerCase());

      return (
        matchesCategory &&
        matchesSpecialty &&
        matchesSearch
      );
    });

    // Sorting
    if (sortBy === "rating") {
      result.sort(
        (a, b) => Number(b.rating || 0) - Number(a.rating || 0)
      );
    }

    if (sortBy === "experience") {
      result.sort(
        (a, b) =>
          Number(b.experience || b.experienceYears || 0) -
          Number(a.experience || a.experienceYears || 0)
      );
    }

    if (sortBy === "low") {
      result.sort(
        (a, b) => Number(a.fee || 0) - Number(b.fee || 0)
      );
    }

    if (sortBy === "high") {
      result.sort(
        (a, b) => Number(b.fee || 0) - Number(a.fee || 0)
      );
    }

    return result;
  }, [
    selectedCategory,
    selectedSpecialty,
    searchTerm,
    sortBy,
  ]);

  // Category change
  const handleCategoryChange = (e) => {
    const category = e.target.value;

    setSelectedCategory(category);
    setSelectedSpecialty("All");

    if (category === "All") {
      setSearchParams({});
    } else {
      setSearchParams({ category });
    }
  };

  // Specialty change
  const handleSpecialtyChange = (e) => {
    setSelectedSpecialty(e.target.value);
  };

  return (
    <div className="min-h-screen bg-[#F5F6F8]">

      {/* Header */}
      <section className="bg-[#EAF5EF] px-5 py-14 md:py-16">
        <div className="mx-auto max-w-6xl">

          <span className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-semibold text-[#087F6C]">
            <Stethoscope size={17} />
            Our Medical Experts
          </span>

          <h1 className="mt-5 text-4xl font-bold text-[#102D22] md:text-5xl">
            Find Your Doctor
          </h1>

          <p className="mt-4 max-w-2xl leading-7 text-gray-600">
            Explore our experienced healthcare professionals and
            choose the right doctor for your needs.
          </p>

        </div>
      </section>

      {/* Main Section */}
      <section className="px-5 py-12 md:py-16">
        <div className="mx-auto max-w-6xl">

          {/* Filters */}
          <div className="mb-10 rounded-3xl border border-gray-100 bg-white p-5 shadow-sm md:p-7">

            <div className="mb-6 flex items-center gap-2">
              <SlidersHorizontal className="text-[#087F6C]" size={21} />

              <h2 className="text-lg font-bold text-[#102D22]">
                Find Your Required Doctor
              </h2>
            </div>

            <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">

              {/* Search */}
              <div>
                <label className="mb-2 block text-sm font-semibold text-[#102D22]">
                  Search Doctor
                </label>

                <div className="flex items-center rounded-xl border border-gray-200 px-4">
                  <Search size={18} className="text-gray-400" />

                  <input
                    type="text"
                    placeholder="Doctor name..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full bg-transparent px-3 py-3 outline-none"
                  />
                </div>
              </div>

              {/* Category */}
              <div>
                <label className="mb-2 block text-sm font-semibold text-[#102D22]">
                  Treatment Category
                </label>

                <select
                  value={selectedCategory}
                  onChange={handleCategoryChange}
                  className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 outline-none focus:border-[#087F6C]"
                >
                  {categories.map((category) => (
                    <option key={category} value={category}>
                      {category === "All"
                        ? "All Categories"
                        : category}
                    </option>
                  ))}
                </select>
              </div>

              {/* Specialization */}
              <div>
                <label className="mb-2 block text-sm font-semibold text-[#102D22]">
                  Specialization
                </label>

                <select
                  value={selectedSpecialty}
                  onChange={handleSpecialtyChange}
                  className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 outline-none focus:border-[#087F6C]"
                >
                  {specializations.map((specialty) => (
                    <option key={specialty} value={specialty}>
                      {specialty === "All"
                        ? "All Specializations"
                        : specialty}
                    </option>
                  ))}
                </select>
              </div>

              {/* Sort */}
              <div>
                <label className="mb-2 block text-sm font-semibold text-[#102D22]">
                  Sort Doctors
                </label>

                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 outline-none focus:border-[#087F6C]"
                >
                  <option value="default">Default</option>
                  <option value="rating">Highest Rating</option>
                  <option value="experience">Most Experienced</option>
                  <option value="low">Fee: Low to High</option>
                  <option value="high">Fee: High to Low</option>
                </select>
              </div>

            </div>

            {/* Selected Category */}
            {selectedCategory !== "All" && (
              <div className="mt-5 rounded-xl bg-[#EAF5EF] px-4 py-3 text-sm text-[#087F6C]">
                Showing specializations for{" "}
                <strong>{selectedCategory}</strong> only.
              </div>
            )}

          </div>

          {/* Doctor Count */}
          <div className="mb-7 flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-2xl font-bold text-[#102D22]">
                Available Doctors
              </h2>

              <p className="mt-1 text-sm text-gray-500">
                {filteredDoctors.length} doctors found
              </p>
            </div>
          </div>

          {/* Doctor Cards */}
          {filteredDoctors.length > 0 ? (

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">

              {filteredDoctors.map((doctor) => (

                <div
                  key={doctor.id}
                  className="overflow-hidden rounded-3xl border border-gray-100 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg"
                >

                  {/* Doctor Image */}
                  <div className="relative h-64 overflow-hidden bg-[#EAF5EF]">

                    {doctor.image ? (
                      <img
                        src={doctor.image}
                        alt={doctor.name}
                        className="h-full w-full object-cover object-top"
                      />
                    ) : (
                      <div className="flex h-full items-center justify-center text-[#087F6C]">
                        <Stethoscope size={55} />
                      </div>
                    )}

                    <span className="absolute left-4 top-4 rounded-full bg-[#C6F367] px-4 py-1.5 text-xs font-bold text-[#102D22]">
                      {doctor.category}
                    </span>

                  </div>

                  {/* Doctor Details */}
                  <div className="p-6">

                    <div className="flex items-start justify-between gap-3">

                      <div>
                        <h3 className="text-xl font-bold text-[#102D22]">
                          {doctor.name}
                        </h3>

                        <p className="mt-1 text-sm font-medium text-[#087F6C]">
                          {doctor.specialty}
                        </p>
                      </div>

                      <div className="flex items-center gap-1 rounded-lg bg-[#FFF8E7] px-2 py-1 text-sm font-bold text-[#B7791F]">
                        <Star size={14} fill="currentColor" />
                        {doctor.rating || "4.8"}
                      </div>

                    </div>

                    <div className="mt-5 space-y-3 border-t border-gray-100 pt-4">

                      <div className="flex items-center justify-between text-sm">
                        <span className="text-gray-500">
                          Experience
                        </span>

                        <span className="font-semibold text-[#102D22]">
                          {doctor.experience ||
                            doctor.experienceYears ||
                            "N/A"}{" "}
                          Years
                        </span>
                      </div>

                      <div className="flex items-center justify-between text-sm">
                        <span className="text-gray-500">
                          Consultation Fee
                        </span>

                        <span className="flex items-center font-bold text-[#087F6C]">
                          <IndianRupee size={15} />
                          {doctor.fee || "N/A"}
                        </span>
                      </div>

                    </div>

                    <div className="mt-6 grid grid-cols-2 gap-3">

                      <Link
                        to={`/doctor/${doctor.id}`}
                        className="flex items-center justify-center rounded-full border border-[#087F6C] px-3 py-3 text-sm font-semibold text-[#087F6C] transition hover:bg-[#EAF5EF]"
                      >
                        View Profile
                      </Link>

                      <Link
                        to={`/appointment?doctor=${doctor.id}`}
                        className="flex items-center justify-center gap-1 rounded-full bg-[#087F6C] px-3 py-3 text-sm font-semibold text-white transition hover:bg-[#065F52]"
                      >
                        Book Now
                        <ArrowRight size={15} />
                      </Link>

                    </div>

                  </div>

                </div>

              ))}

            </div>

          ) : (

            <div className="rounded-3xl bg-white px-5 py-16 text-center shadow-sm">

              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#EAF5EF] text-[#087F6C]">
                <Stethoscope size={30} />
              </div>

              <h3 className="mt-5 text-xl font-bold text-[#102D22]">
                No Doctors Found
              </h3>

              <p className="mt-2 text-gray-500">
                No doctors are currently available in this category.
              </p>

              <button
                onClick={() => {
                  setSelectedCategory("All");
                  setSelectedSpecialty("All");
                  setSearchTerm("");
                  setSearchParams({});
                }}
                className="mt-6 rounded-full bg-[#087F6C] px-7 py-3 font-semibold text-white hover:bg-[#065F52]"
              >
                View All Doctors
              </button>

            </div>

          )}

        </div>
      </section>

    </div>
  );
}