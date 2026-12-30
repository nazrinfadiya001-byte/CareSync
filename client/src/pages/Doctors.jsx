import { useEffect, useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import {
  Search,
  Star,
  Clock,
  IndianRupee,
  Stethoscope,
  ArrowRight,
  Filter,
  UserRound,
} from "lucide-react";

import { doctors as existingDoctors } from "../data";

const categories = [
  "Allopathy",
  "Ayurveda",
  "Homeopathy",
  "Physiotherapy",
  "Naturopathy",
  "Nutritionist",
  "Dental",
  "Siddha",
  "Unani",
  "Counselling Psychology",
  "Mental Health",
];

export default function Doctors() {
  const [searchParams, setSearchParams] = useSearchParams();

  const [addedDoctors, setAddedDoctors] = useState([]);

  const [category, setCategory] = useState(
    searchParams.get("category") || "All"
  );

  const [specialty, setSpecialty] = useState("All");
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("recommended");

  // Load newly added doctors
  useEffect(() => {
    const loadDoctors = () => {
      try {
        const saved = JSON.parse(
          localStorage.getItem("addedDoctors") || "[]"
        );

        setAddedDoctors(Array.isArray(saved) ? saved : []);
      } catch {
        setAddedDoctors([]);
      }
    };

    loadDoctors();

    window.addEventListener("storage", loadDoctors);

    return () => {
      window.removeEventListener("storage", loadDoctors);
    };
  }, []);

  // Combine existing and newly added doctors
  const allDoctors = useMemo(() => {
    return [...existingDoctors, ...addedDoctors];
  }, [addedDoctors]);

  // Get specializations based on selected category
  const specializations = useMemo(() => {
    if (category === "All") return [];

    return [
      ...new Set(
        allDoctors
          .filter((doctor) => doctor.category === category)
          .map((doctor) => doctor.specialty)
          .filter(Boolean)
      ),
    ];
  }, [allDoctors, category]);

  // Filter and sort doctors
  const filteredDoctors = useMemo(() => {
    let result = allDoctors.filter((doctor) => {
      const matchesCategory =
        category === "All" || doctor.category === category;

      const matchesSpecialty =
        specialty === "All" || doctor.specialty === specialty;

      const searchText = search.toLowerCase();

      const matchesSearch =
        doctor.name?.toLowerCase().includes(searchText) ||
        doctor.specialty?.toLowerCase().includes(searchText) ||
        doctor.category?.toLowerCase().includes(searchText);

      return (
        matchesCategory &&
        matchesSpecialty &&
        matchesSearch
      );
    });

    if (sort === "rating") {
      result.sort(
        (a, b) => Number(b.rating || 0) - Number(a.rating || 0)
      );
    }

    if (sort === "experience") {
      result.sort(
        (a, b) =>
          Number(b.experience || 0) -
          Number(a.experience || 0)
      );
    }

    if (sort === "fee-low") {
      result.sort(
        (a, b) => Number(a.fee || 0) - Number(b.fee || 0)
      );
    }

    if (sort === "fee-high") {
      result.sort(
        (a, b) => Number(b.fee || 0) - Number(a.fee || 0)
      );
    }

    return result;
  }, [allDoctors, category, specialty, search, sort]);

  // Change category
  const handleCategoryChange = (value) => {
    setCategory(value);
    setSpecialty("All");

    if (value === "All") {
      setSearchParams({});
    } else {
      setSearchParams({ category: value });
    }
  };

  return (
    <div className="min-h-screen bg-[#F5F6F8] px-4 py-12 sm:px-6">
      <div className="mx-auto max-w-7xl">

        {/* Header */}
        <div className="mb-10">
          <p className="mb-2 text-sm font-bold uppercase tracking-widest text-[#087F6C]">
            CareSync Healthcare
          </p>

          <h1 className="text-3xl font-bold text-[#102D22] sm:text-4xl">
            Find Your Doctor
          </h1>

          <p className="mt-2 text-sm text-gray-500">
            Find experienced healthcare professionals for your needs.
          </p>
        </div>

        {/* Search and Filters */}
        <div className="mb-9 rounded-3xl border border-[#E3ECE6] bg-white p-5 shadow-sm">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">

            {/* Search */}
            <div className="relative">
              <Search
                size={18}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-[#087F6C]"
              />

              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search doctor..."
                className="w-full rounded-xl border border-[#DCE8E0] bg-[#F8FBF9] py-3.5 pl-11 pr-4 text-sm outline-none focus:border-[#087F6C]"
              />
            </div>

            {/* Category */}
            <select
              value={category}
              onChange={(e) => handleCategoryChange(e.target.value)}
              className="rounded-xl border border-[#DCE8E0] bg-[#F8FBF9] px-4 py-3.5 text-sm outline-none focus:border-[#087F6C]"
            >
              <option value="All">All Categories</option>

              {categories.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>

            {/* Specialization */}
            <select
              value={specialty}
              onChange={(e) => setSpecialty(e.target.value)}
              disabled={category === "All"}
              className="rounded-xl border border-[#DCE8E0] bg-[#F8FBF9] px-4 py-3.5 text-sm outline-none focus:border-[#087F6C] disabled:opacity-50"
            >
              <option value="All">All Specializations</option>

              {specializations.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>

            {/* Sort */}
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value)}
              className="rounded-xl border border-[#DCE8E0] bg-[#F8FBF9] px-4 py-3.5 text-sm outline-none focus:border-[#087F6C]"
            >
              <option value="recommended">Recommended</option>
              <option value="rating">Highest Rating</option>
              <option value="experience">Experience</option>
              <option value="fee-low">Fee: Low to High</option>
              <option value="fee-high">Fee: High to Low</option>
            </select>

          </div>

          <div className="mt-4 flex items-center gap-2 text-sm text-gray-500">
            <Filter size={16} />
            Showing {filteredDoctors.length} doctors
          </div>
        </div>

        {/* Doctors Grid */}
        {filteredDoctors.length > 0 ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">

            {filteredDoctors.map((doctor) => (
              <div
                key={doctor.id}
                className="group overflow-hidden rounded-3xl border border-[#E3ECE6] bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl"
              >

                {/* Doctor Image */}
                <div className="relative h-64 overflow-hidden bg-[#EAF5EF]">
                  {doctor.image ? (
                    <img
                      src={doctor.image}
                      alt={doctor.name}
                      className="h-full w-full object-cover object-top transition duration-500 group-hover:scale-105"
                    />
                  ) : (
                    <div className="flex h-full items-center justify-center text-[#087F6C]">
                      <UserRound size={80} />
                    </div>
                  )}

                  <div className="absolute left-4 top-4 rounded-full bg-[#C6F367] px-3 py-1.5 text-xs font-bold text-[#102D22]">
                    {doctor.category || "Healthcare"}
                  </div>

                  {doctor.available && (
                    <div className="absolute right-4 top-4 rounded-full bg-white px-3 py-1.5 text-xs font-semibold text-[#087F6C]">
                      Available
                    </div>
                  )}
                </div>

                {/* Doctor Details */}
                <div className="p-5">
                  <h2 className="text-xl font-bold text-[#102D22]">
                    {doctor.name}
                  </h2>

                  <p className="mt-1 text-sm font-medium text-[#087F6C]">
                    {doctor.specialty}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-3">
                    <span className="flex items-center gap-1.5 text-xs text-gray-500">
                      <Star
                        size={15}
                        className="fill-[#E9B949] text-[#E9B949]"
                      />
                      {doctor.rating || "New"}
                    </span>

                    <span className="flex items-center gap-1.5 text-xs text-gray-500">
                      <Clock size={15} />
                      {doctor.experience || 0} Years
                    </span>
                  </div>

                  <div className="mt-5 flex items-center justify-between border-t border-[#EAF0EB] pt-4">
                    <div>
                      <p className="text-xs text-gray-500">
                        Consultation Fee
                      </p>

                      <p className="mt-1 flex items-center text-xl font-bold text-[#102D22]">
                        <IndianRupee size={17} />
                        {doctor.fee || 0}
                      </p>
                    </div>

                    <Link
                      to={`/appointment?doctorId=${doctor.id}`}
                      className="flex items-center gap-2 rounded-xl bg-[#087F6C] px-4 py-3 text-xs font-bold text-white transition hover:bg-[#065F52]"
                    >
                      Book Now
                      <ArrowRight size={15} />
                    </Link>
                  </div>

                  <Link
                    to={`/doctor/${doctor.id}`}
                    className="mt-4 block text-center text-sm font-semibold text-[#087F6C] hover:underline"
                  >
                    View Doctor Details
                  </Link>
                </div>
              </div>
            ))}

          </div>
        ) : (
          <div className="rounded-3xl border border-[#E3ECE6] bg-white px-5 py-16 text-center">
            <Stethoscope
              size={50}
              className="mx-auto mb-4 text-[#087F6C]"
            />

            <h2 className="text-xl font-bold text-[#102D22]">
              No Doctors Found
            </h2>

            <p className="mt-2 text-sm text-gray-500">
              Try another category or specialization.
            </p>
          </div>
        )}

      </div>
    </div>
  );
}