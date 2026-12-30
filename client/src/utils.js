const BOOKING_KEY = "caresync_bookings";

const demoAppointment = {
  id: "caresync-demo-appointment",
  patientName: "Aisha Rahman",
  email: "aisha.rahman@example.com",
  phone: "9876543210",

  category: "Allopathy",
  treatment: "Cardiology",

  doctorId: 1,
  doctorName: "Dr. Elena Bennett",
  specialty: "Cardiology",

  fee: 500,
  date: "2026-12-29",
  time: "10:30 AM",

  reason: "Experiencing occasional headaches and high blood pressure.",
  message: "Experiencing occasional headaches and high blood pressure.",

  status: "Completed",

  createdAt: "2026-12-28T09:00:00.000Z",

  prescription: {
    diagnosis: "Mild hypertension",

    medicines: [
      {
        name: "Amlodipine 2.5 mg",
        dosage: "As directed by the doctor",
        duration: "30 days",
        instructions: "Take as prescribed."
      },
      {
        name: "Vitamin D3",
        dosage: "As directed by the doctor",
        duration: "30 days",
        instructions: "Take as prescribed."
      }
    ],

    instructions:
      "Monitor blood pressure regularly. Reduce salt intake, drink enough water, maintain a healthy diet and get adequate sleep. Follow the doctor's advice.",

    tests: [
      "Blood Pressure Monitoring",
      "Complete Blood Count (CBC)",
      "Lipid Profile"
    ],

    followUp: "After 30 days",

    doctorName: "Dr. Elena Bennett",

    issuedAt: "2026-12-29T11:30:00.000Z"
  }
};

export function readBookings() {
  try {
    const bookings = JSON.parse(
      localStorage.getItem(BOOKING_KEY) || "[]"
    );

    const validBookings = Array.isArray(bookings)
      ? bookings
      : [];

    // Add demo appointment only once.
    const demoExists = validBookings.some(
      (booking) =>
        booking.id === "caresync-demo-appointment"
    );

    if (!demoExists) {
      const updatedBookings = [
        demoAppointment,
        ...validBookings
      ];

      localStorage.setItem(
        BOOKING_KEY,
        JSON.stringify(updatedBookings)
      );

      return updatedBookings;
    }

    return validBookings;
  } catch (error) {
    console.error("Unable to read bookings:", error);
    return [demoAppointment];
  }
}

export function saveBookings(bookings) {
  try {
    localStorage.setItem(
      BOOKING_KEY,
      JSON.stringify(bookings)
    );

    window.dispatchEvent(
      new Event("bookingsUpdated")
    );
  } catch (error) {
    console.error("Unable to save bookings:", error);
  }
}

export function todayString() {
  const date = new Date();

  const local = new Date(
    date.getTime() -
      date.getTimezoneOffset() * 60000
  );

  return local.toISOString().slice(0, 10);
}

export function formatDate(value) {
  if (!value) return "";

  return new Date(
    `${value}T00:00:00`
  ).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric"
  });
}