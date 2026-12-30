// =====================================
// DOCTOR IMAGE IMPORTS
// =====================================

import doctor1 from "./assets/doctorg1.jpg";
import doctor2 from "./assets/doctorg2.jpg";
import doctor3 from "./assets/doctorg3.jpg";
import doctor4 from "./assets/doctorb4.jpg";
import doctor5 from "./assets/doctorg5.jpg";
import doctor6 from "./assets/doctorb6.jpg";
import doctor7 from "./assets/doctorg7.jpg";

// Available local images
const doctorImages = [
  doctor1,
  doctor2,
  doctor3,
  doctor4,
  doctor5,
  doctor6,
  doctor7,
];

// =====================================
// DOCTOR DATA
// =====================================

const doctorData = [
  // ALLOPATHY
  {
    name: "Dr. Elena Bennett",
    category: "Allopathy",
    specialty: "Cardiology",
    experience: 10,
    rating: 4.9,
    fee: 500,
  },
  {
    name: "Dr. Angel Davis",
    category: "Allopathy",
    specialty: "Neurology",
    experience: 8,
    rating: 4.8,
    fee: 600,
  },
  {
    name: "Dr. Priya Nair",
    category: "Allopathy",
    specialty: "Dermatology",
    experience: 7,
    rating: 4.9,
    fee: 450,
  },
  {
    name: "Dr. James Wilson",
    category: "Allopathy",
    specialty: "Orthopedics",
    experience: 12,
    rating: 4.7,
    fee: 550,
  },
  {
    name: "Dr. Sophia Martin",
    category: "Allopathy",
    specialty: "Pediatrics",
    experience: 9,
    rating: 4.9,
    fee: 500,
  },
  {
    name: "Dr. Olivia Grace",
    category: "Allopathy",
    specialty: "Gynecology",
    experience: 8,
    rating: 4.9,
    fee: 550,
  },
  {
    name: "Dr. Michael Anderson",
    category: "Allopathy",
    specialty: "General Medicine",
    experience: 13,
    rating: 4.8,
    fee: 400,
  },
  {
    name: "Dr. Noah Williams",
    category: "Allopathy",
    specialty: "ENT",
    experience: 10,
    rating: 4.9,
    fee: 500,
  },
  {
    name: "Dr. Maya Joseph",
    category: "Allopathy",
    specialty: "Ophthalmology",
    experience: 7,
    rating: 4.8,
    fee: 450,
  },

  // AYURVEDA
  {
    name: "Dr. Aarav Menon",
    category: "Ayurveda",
    specialty: "Panchakarma",
    experience: 12,
    rating: 4.9,
    fee: 600,
  },
  {
    name: "Dr. Meera Nair",
    category: "Ayurveda",
    specialty: "Ayurvedic Consultation",
    experience: 9,
    rating: 4.8,
    fee: 450,
  },
  {
    name: "Dr. Devika Pillai",
    category: "Ayurveda",
    specialty: "Ayurvedic Dermatology",
    experience: 8,
    rating: 4.8,
    fee: 500,
  },

  // HOMEOPATHY
  {
    name: "Dr. Rohan Das",
    category: "Homeopathy",
    specialty: "General Homeopathy",
    experience: 10,
    rating: 4.8,
    fee: 400,
  },
  {
    name: "Dr. Kavya Menon",
    category: "Homeopathy",
    specialty: "Skin Treatment",
    experience: 8,
    rating: 4.9,
    fee: 450,
  },
  {
    name: "Dr. Anjali Roy",
    category: "Homeopathy",
    specialty: "Child Care",
    experience: 7,
    rating: 4.8,
    fee: 400,
  },

  // PHYSIOTHERAPY
  {
    name: "Dr. Arjun Varma",
    category: "Physiotherapy",
    specialty: "Sports Physiotherapy",
    experience: 9,
    rating: 4.9,
    fee: 500,
  },
  {
    name: "Dr. Nisha Thomas",
    category: "Physiotherapy",
    specialty: "Pain Rehabilitation",
    experience: 7,
    rating: 4.8,
    fee: 400,
  },
  {
    name: "Dr. Rahul Kumar",
    category: "Physiotherapy",
    specialty: "Orthopedic Physiotherapy",
    experience: 8,
    rating: 4.7,
    fee: 450,
  },

  // NATUROPATHY
  {
    name: "Dr. Kiran Mathew",
    category: "Naturopathy",
    specialty: "Natural Healing",
    experience: 11,
    rating: 4.9,
    fee: 500,
  },
  {
    name: "Dr. Anu George",
    category: "Naturopathy",
    specialty: "Yoga Therapy",
    experience: 8,
    rating: 4.8,
    fee: 400,
  },
  {
    name: "Dr. Vivek Raj",
    category: "Naturopathy",
    specialty: "Detox Therapy",
    experience: 7,
    rating: 4.7,
    fee: 450,
  },

  // NUTRITIONIST
  {
    name: "Dr. Ananya Pillai",
    category: "Nutritionist",
    specialty: "Weight Management",
    experience: 7,
    rating: 4.9,
    fee: 350,
  },
  {
    name: "Dr. Riya George",
    category: "Nutritionist",
    specialty: "Clinical Nutrition",
    experience: 6,
    rating: 4.8,
    fee: 400,
  },
  {
    name: "Dr. Neha Sharma",
    category: "Nutritionist",
    specialty: "Sports Nutrition",
    experience: 8,
    rating: 4.9,
    fee: 450,
  },

  // DENTAL
  {
    name: "Dr. Kevin Thomas",
    category: "Dental",
    specialty: "General Dentistry",
    experience: 9,
    rating: 4.8,
    fee: 500,
  },
  {
    name: "Dr. Aditi Menon",
    category: "Dental",
    specialty: "Orthodontics",
    experience: 8,
    rating: 4.9,
    fee: 600,
  },
  {
    name: "Dr. Sanjay Rao",
    category: "Dental",
    specialty: "Oral Surgery",
    experience: 11,
    rating: 4.8,
    fee: 700,
  },
  {
    name: "Dr. Sneha Joseph",
    category: "Dental",
    specialty: "Pediatric Dentistry",
    experience: 6,
    rating: 4.7,
    fee: 450,
  },

  // SIDDHA
  {
    name: "Dr. Anjali Menon",
    category: "Siddha",
    specialty: "Siddha Consultation",
    experience: 10,
    rating: 4.8,
    fee: 450,
  },
  {
    name: "Dr. Praveen Kumar",
    category: "Siddha",
    specialty: "Siddha Medicine",
    experience: 8,
    rating: 4.7,
    fee: 400,
  },

  // UNANI
  {
    name: "Dr. Rahim Ali",
    category: "Unani",
    specialty: "Unani Consultation",
    experience: 12,
    rating: 4.9,
    fee: 500,
  },
  {
    name: "Dr. Farhan Ahmed",
    category: "Unani",
    specialty: "Regimental Therapy",
    experience: 9,
    rating: 4.8,
    fee: 450,
  },

  // COUNSELLING PSYCHOLOGY
  {
    name: "Dr. Sarah Mathew",
    category: "Counselling Psychology",
    specialty: "Individual Counselling",
    experience: 9,
    rating: 4.9,
    fee: 600,
  },
  {
    name: "Dr. Maria Joseph",
    category: "Counselling Psychology",
    specialty: "Family Counselling",
    experience: 8,
    rating: 4.8,
    fee: 550,
  },
  {
    name: "Dr. Akash Nair",
    category: "Counselling Psychology",
    specialty: "Child Psychology",
    experience: 7,
    rating: 4.8,
    fee: 500,
  },

  // MENTAL HEALTH
  {
    name: "Dr. Neethu Raj",
    category: "Mental Health",
    specialty: "Psychiatry",
    experience: 10,
    rating: 4.9,
    fee: 700,
  },
  {
    name: "Dr. Alan Thomas",
    category: "Mental Health",
    specialty: "Clinical Psychology",
    experience: 8,
    rating: 4.8,
    fee: 600,
  },
  {
    name: "Dr. Diya Krishnan",
    category: "Mental Health",
    specialty: "Stress Management",
    experience: 6,
    rating: 4.7,
    fee: 450,
  },
];

// =====================================
// EXPORT DOCTORS
// =====================================

export const doctors = doctorData.map((doctor, index) => ({
  id: index + 1,

  ...doctor,

  // Assign an available local image to each doctor
  image: doctorImages[index % doctorImages.length],

  reviews: 70 + index * 3,

  available: true,
}));

export default doctors;