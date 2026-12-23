import DoctorDirectory from "../components/DoctorDirectory";

export default function Doctors() {
  return (
    <main>

      <div className="bg-white py-12">

        <div className="mx-auto max-w-7xl px-5">

          <span className="pill">
            CareSync Directory
          </span>

          <h1 className="section-title mt-4">
            Find the right specialist for you
          </h1>

          <p className="mt-3 max-w-2xl text-muted">
            Explore verified specialists, compare consultation
            fees and choose a convenient time.
          </p>

        </div>

      </div>

      <DoctorDirectory />

    </main>
  );
}