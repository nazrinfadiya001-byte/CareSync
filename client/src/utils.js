const BOOKING_KEY = "caresync_bookings";

export function readBookings() {
  try {
    return JSON.parse(
      localStorage.getItem(BOOKING_KEY) || "[]"
    );
  } catch {
    return [];
  }
}

export function saveBookings(bookings) {
  localStorage.setItem(
    BOOKING_KEY,
    JSON.stringify(bookings)
  );
}

export function todayString() {
  const date = new Date();

  const local = new Date(
    date.getTime() - date.getTimezoneOffset() * 60000
  );

  return local.toISOString().slice(0, 10);
}

export function formatDate(value) {
  if (!value) return "";

  return new Date(`${value}T00:00:00`).toLocaleDateString(
    "en-IN",
    {
      day: "numeric",
      month: "short",
      year: "numeric"
    }
  );
}