// Super Admin localStorage helpers

const ADMIN_KEYS = {
  doctors: "caresync_admin_doctors",
  patients: "caresync_admin_patients",
  appointments: "caresync_admin_appointments",
  payments: "caresync_admin_payments",
  notifications: "caresync_admin_notifications",
  categories: "caresync_admin_categories",
  specializations: "caresync_admin_specializations",
  subscriptions: "caresync_admin_subscriptions",
  reviews: "caresync_admin_reviews",
};

// Read data
export function readAdminList(type) {
  const key = ADMIN_KEYS[type];

  if (!key) return [];

  try {
    const saved = localStorage.getItem(key);

    if (saved) {
      const parsed = JSON.parse(saved);
      return Array.isArray(parsed) ? parsed : [];
    }

    // Support older doctor storage
    if (type === "doctors") {
      const oldKeys = ["caresync_doctors", "doctors"];

      for (const oldKey of oldKeys) {
        const oldData = localStorage.getItem(oldKey);

        if (oldData) {
          const parsed = JSON.parse(oldData);

          if (Array.isArray(parsed)) {
            localStorage.setItem(key, JSON.stringify(parsed));
            return parsed;
          }
        }
      }
    }

    return [];
  } catch (error) {
    console.error(`Unable to read ${type}:`, error);
    return [];
  }
}

// Save data
export function saveAdminList(type, list) {
  const key = ADMIN_KEYS[type];

  if (!key) {
    console.error(`Unknown admin data type: ${type}`);
    return false;
  }

  if (!Array.isArray(list)) {
    console.error(`${type} data must be an array`);
    return false;
  }

  try {
    localStorage.setItem(key, JSON.stringify(list));

    window.dispatchEvent(
      new CustomEvent("caresync-admin-data-updated", {
        detail: { type },
      })
    );

    return true;
  } catch (error) {
    console.error(`Unable to save ${type}:`, error);
    return false;
  }
}

// Alias used by Super Admin pages
export function writeAdminList(type, list) {
  return saveAdminList(type, list);
}

// Generate unique ID
export function createAdminId() {
  return `${Date.now()}-${Math.random()
    .toString(36)
    .slice(2, 8)}`;
}