import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  Search,
  CalendarDays,
  Clock,
  ArrowRight,
  HeartPulse,
} from "lucide-react";

export const blogs = [
  {
    id: 1,
    category: "Healthy Living",
    title: "10 Simple Ways to Maintain a Healthy Lifestyle",
    description:
      "Discover simple daily habits that can improve your physical and mental health and help you live a healthier life.",
    author: "Dr. Elena Bennett",
    date: "December 18, 2026",
    readTime: "5 min read",
    image:
      "https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=1000",
    content: [
      {
        heading: "Start Your Day with a Healthy Routine",
        text: "A healthy morning routine can make a big difference to your overall wellbeing. Start your day with a glass of water, a nutritious breakfast, and a few minutes of movement.",
      },
      {
        heading: "Eat a Balanced Diet",
        text: "Include fresh fruits, vegetables, whole grains, proteins, and healthy fats in your meals. A balanced diet provides essential nutrients and supports your immune system.",
      },
      {
        heading: "Stay Physically Active",
        text: "Regular physical activity helps maintain a healthy weight, strengthens your heart, and improves your mood. Try walking, cycling, yoga, or any activity you enjoy.",
      },
      {
        heading: "Get Enough Sleep",
        text: "Quality sleep is essential for physical and mental health. Maintain a consistent sleep schedule and aim for sufficient rest every night.",
      },
      {
        heading: "Stay Hydrated",
        text: "Drink enough water throughout the day. Proper hydration supports digestion, circulation, and normal body functions.",
      },
      {
        heading: "Final Thoughts",
        text: "Healthy living is about small, consistent improvements. Start with simple habits and gradually build a routine that works for you.",
      },
    ],
  },
  {
    id: 2,
    category: "Heart Health",
    title: "Understanding the Importance of Heart Health",
    description:
      "Learn how to protect your heart through healthy food choices, regular exercise, and routine checkups.",
    author: "Dr. James Wilson",
    date: "December 15, 2026",
    readTime: "6 min read",
    image:
      "https://images.unsplash.com/photo-1505751172876-fa1923c5c528?w=1000",
    content: [
      {
        heading: "Why Heart Health Matters",
        text: "Your heart plays an essential role in keeping your body functioning. Maintaining cardiovascular health helps support your overall wellbeing.",
      },
      {
        heading: "Choose Heart-Healthy Foods",
        text: "Eat vegetables, fruits, whole grains, and healthy sources of protein. Limiting excessive salt and highly processed foods can also support heart health.",
      },
      {
        heading: "Exercise Regularly",
        text: "Regular physical activity helps improve cardiovascular fitness. Walking, swimming, and cycling are examples of activities that can benefit your heart.",
      },
      {
        heading: "Schedule Regular Checkups",
        text: "Routine health checkups can help monitor blood pressure, cholesterol, and other important health indicators.",
      },
      {
        heading: "Final Thoughts",
        text: "Taking care of your heart begins with everyday choices. Consult a healthcare professional for advice suited to your health needs.",
      },
    ],
  },
  {
    id: 3,
    category: "Mental Health",
    title: "How to Manage Stress and Improve Mental Health",
    description:
      "Explore practical ways to manage everyday stress and build a healthier relationship with your mind.",
    author: "Dr. Angel Davis",
    date: "December 12, 2026",
    readTime: "4 min read",
    image:
      "https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?w=1000",
    content: [
      {
        heading: "Understand Your Stress",
        text: "Stress is a normal response to challenging situations. Recognizing what causes your stress is an important first step toward managing it.",
      },
      {
        heading: "Practice Mindfulness",
        text: "Deep breathing, meditation, and mindfulness exercises can help you slow down and focus on the present moment.",
      },
      {
        heading: "Maintain a Healthy Routine",
        text: "Regular sleep, balanced meals, and physical activity can support emotional wellbeing.",
      },
      {
        heading: "Talk to Someone",
        text: "Sharing your feelings with someone you trust can help you feel supported. If stress becomes difficult to manage, consider speaking with a mental health professional.",
      },
      {
        heading: "Final Thoughts",
        text: "Taking care of your mental health is just as important as taking care of your physical health. Give yourself time and seek support when needed.",
      },
    ],
  },
  {
    id: 4,
    category: "Nutrition",
    title: "Healthy Eating Habits for a Better Life",
    description:
      "A balanced diet plays an important role in your health. Learn how to make better food choices every day.",
    author: "Dr. Priya Nair",
    date: "December 10, 2026",
    readTime: "5 min read",
    image:
      "https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=1000",
    content: [
      {
        heading: "Eat a Variety of Foods",
        text: "Include different fruits, vegetables, whole grains, and protein sources in your daily meals to get a variety of nutrients.",
      },
      {
        heading: "Control Portion Sizes",
        text: "Pay attention to portion sizes and eat according to your body's needs. Eating slowly can also help you recognize when you are full.",
      },
      {
        heading: "Reduce Processed Foods",
        text: "Try to limit foods that are high in added sugar, salt, and unhealthy fats. Choose fresh and minimally processed alternatives whenever possible.",
      },
      {
        heading: "Stay Hydrated",
        text: "Water is important for digestion, temperature regulation, and many other body functions.",
      },
      {
        heading: "Final Thoughts",
        text: "Healthy eating does not mean following a strict diet. Focus on balanced meals and sustainable food habits.",
      },
    ],
  },
  {
    id: 5,
    category: "Healthcare",
    title: "Why Regular Health Checkups Matter",
    description:
      "Regular health checkups help identify potential health problems early and support preventive care.",
    author: "Dr. Sophia Martin",
    date: "December 08, 2026",
    readTime: "4 min read",
    image:
      "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=1000",
    content: [
      {
        heading: "Early Detection",
        text: "Routine checkups can help identify certain health concerns before noticeable symptoms develop.",
      },
      {
        heading: "Monitor Your Health",
        text: "Regular appointments help healthcare professionals monitor important health indicators and understand changes over time.",
      },
      {
        heading: "Personalized Health Advice",
        text: "A doctor can provide recommendations based on your health history, lifestyle, and individual needs.",
      },
      {
        heading: "Build a Relationship with Your Doctor",
        text: "Regular consultations help you communicate your concerns and make informed decisions about your healthcare.",
      },
      {
        heading: "Final Thoughts",
        text: "Preventive healthcare is an important part of maintaining long-term wellbeing. Ask your doctor how often you should schedule checkups.",
      },
    ],
  },
  {
    id: 6,
    category: "Healthy Living",
    title: "The Benefits of Daily Physical Activity",
    description:
      "Discover how regular physical activity can improve your energy, strengthen your body, and support overall wellness.",
    author: "Dr. Michael Anderson",
    date: "December 05, 2026",
    readTime: "6 min read",
    image:
      "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=1000",
    content: [
      {
        heading: "Improve Physical Fitness",
        text: "Regular movement strengthens muscles, supports bone health, and improves cardiovascular fitness.",
      },
      {
        heading: "Support Mental Wellbeing",
        text: "Physical activity can improve mood, reduce everyday stress, and support better sleep.",
      },
      {
        heading: "Choose Activities You Enjoy",
        text: "Walking, dancing, cycling, swimming, and yoga are examples of activities you can include in your routine.",
      },
      {
        heading: "Build Consistency",
        text: "Start with manageable activities and gradually increase your activity level. Consistency is important when building a sustainable habit.",
      },
      {
        heading: "Final Thoughts",
        text: "Find ways to move more throughout your day. If you have a medical condition or concerns about exercise, consult your healthcare professional before starting a new routine.",
      },
    ],
  },
];

const categories = [
  "All",
  "Healthy Living",
  "Heart Health",
  "Mental Health",
  "Nutrition",
  "Healthcare",
];

export default function Blog() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [search, setSearch] = useState("");

  const filteredBlogs = useMemo(() => {
    const searchText = search.trim().toLowerCase();

    return blogs.filter((blog) => {
      const matchesCategory =
        activeCategory === "All" ||
        blog.category === activeCategory;

      const matchesSearch =
        blog.title.toLowerCase().includes(searchText) ||
        blog.description.toLowerCase().includes(searchText) ||
        blog.category.toLowerCase().includes(searchText) ||
        blog.author.toLowerCase().includes(searchText);

      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, search]);

  return (
    <main className="min-h-screen bg-[#F5F7F5] text-[#102719]">
      {/* HERO */}
      <section className="relative overflow-hidden bg-[#102719] px-5 py-20 text-center text-white md:py-24">
        <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-[#C6F367]/10 blur-3xl" />
        <div className="absolute -bottom-24 -left-20 h-72 w-72 rounded-full bg-[#087F6C]/20 blur-3xl" />

        <div className="relative mx-auto max-w-3xl">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-semibold text-[#C6F367]">
            <HeartPulse size={15} />
            CareSync Health Journal
          </span>

          <h1 className="mt-7 text-4xl font-bold leading-tight md:text-6xl">
            Health Tips &
            <br />
            <span className="text-[#C6F367]">
              Wellness Insights
            </span>
          </h1>

          <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-gray-300 md:text-base">
            Explore expert healthcare advice, wellness tips, and helpful
            articles to make healthier choices every day.
          </p>

          <div className="mx-auto mt-8 flex max-w-xl items-center gap-3 rounded-2xl bg-white p-2 shadow-xl">
            <Search className="ml-3 shrink-0 text-gray-400" size={20} />

            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search health articles..."
              className="min-w-0 flex-1 bg-transparent px-2 py-3 text-sm text-gray-800 outline-none"
            />

            {search && (
              <button
                type="button"
                onClick={() => setSearch("")}
                className="rounded-lg p-2 text-gray-400 hover:bg-gray-100"
                aria-label="Clear search"
              >
                <span className="text-lg">×</span>
              </button>
            )}

            <button
              type="button"
              onClick={() => setSearch(search.trim())}
              className="rounded-xl bg-[#C6F367] px-5 py-3 text-sm font-bold text-[#102719] transition hover:bg-[#b4e653]"
            >
              Search
            </button>
          </div>
        </div>
      </section>

      {/* CATEGORY FILTERS */}
      <section className="px-5 pt-8">
        <div className="mx-auto flex max-w-7xl flex-wrap justify-center gap-3">
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => setActiveCategory(category)}
              className={`rounded-full px-5 py-3 text-xs font-semibold transition duration-300 ${
                activeCategory === category
                  ? "bg-[#087F6C] text-white shadow-lg shadow-[#087F6C]/20"
                  : "bg-white text-gray-600 shadow-sm hover:-translate-y-1 hover:bg-[#EAF5EF] hover:text-[#087F6C]"
              }`}
            >
              {category}
            </button>
          ))}
        </div>
      </section>

      {/* BLOG ARTICLES */}
      <section className="px-5 py-12 md:py-16">
        <div className="mx-auto max-w-7xl">
          <div className="mb-9 flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#087F6C]">
                Latest Articles
              </span>

              <h2 className="mt-2 text-3xl font-bold md:text-4xl">
                Explore Our Blogs
              </h2>

              <p className="mt-2 text-sm text-gray-500">
                Knowledge and guidance for a healthier you.
              </p>
            </div>

            <span className="rounded-full bg-[#EAF5EF] px-4 py-2 text-xs font-bold text-[#087F6C]">
              {filteredBlogs.length} Articles
            </span>
          </div>

          {filteredBlogs.length > 0 ? (
            <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
              {filteredBlogs.map((blog) => (
                <article
                  key={blog.id}
                  className="group overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-xl"
                >
                  <div className="relative h-52 overflow-hidden">
                    <img
                      src={blog.image}
                      alt={blog.title}
                      className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
                    />

                    <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />

                    <span className="absolute left-4 top-4 rounded-full bg-[#C6F367] px-4 py-2 text-[11px] font-bold text-[#102719] shadow-md">
                      {blog.category}
                    </span>
                  </div>

                  <div className="flex min-h-[285px] flex-col p-5">
                    <div className="flex flex-wrap items-center gap-4 text-[11px] text-gray-400">
                      <span className="flex items-center gap-1">
                        <CalendarDays size={13} />
                        {blog.date}
                      </span>

                      <span className="flex items-center gap-1">
                        <Clock size={13} />
                        {blog.readTime}
                      </span>
                    </div>

                    <h3 className="mt-4 text-lg font-bold leading-6 transition group-hover:text-[#087F6C]">
                      {blog.title}
                    </h3>

                    <p className="mt-3 flex-1 text-sm leading-6 text-gray-500">
                      {blog.description}
                    </p>

                    <div className="mt-5 flex items-center justify-between gap-3 border-t border-gray-100 pt-4">
                      <span className="text-xs font-medium text-gray-500">
                        {blog.author}
                      </span>

                      <Link
                        to={`/blog/${blog.id}`}
                        className="group/link flex shrink-0 items-center gap-2 text-sm font-semibold text-[#087F6C] transition hover:text-[#102719]"
                      >
                        Read More
                        <ArrowRight
                          size={16}
                          className="transition group-hover/link:translate-x-1"
                        />
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="rounded-3xl bg-white py-16 text-center shadow-sm">
              <Search className="mx-auto text-gray-300" size={42} />

              <h3 className="mt-4 text-xl font-bold">
                No Articles Found
              </h3>

              <p className="mt-2 text-sm text-gray-500">
                Try searching with another keyword or category.
              </p>

              <button
                type="button"
                onClick={() => {
                  setSearch("");
                  setActiveCategory("All");
                }}
                className="mt-5 rounded-full bg-[#087F6C] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#065F52]"
              >
                Clear Filters
              </button>
            </div>
          )}
        </div>
      </section>

      {/* DOCTOR CTA */}
      <section className="px-5 pb-16">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 rounded-3xl bg-[#EAF5EF] px-8 py-10 md:flex-row md:px-14">
          <div>
            <span className="flex items-center gap-2 text-xs font-bold text-[#087F6C]">
              <HeartPulse size={16} />
              Your Health Matters
            </span>

            <h2 className="mt-3 text-2xl font-bold md:text-3xl">
              Need professional medical advice?
            </h2>

            <p className="mt-3 text-sm text-gray-600">
              Connect with experienced doctors through CareSync.
            </p>
          </div>

          <Link
            to="/doctors"
            className="flex items-center gap-2 rounded-xl bg-[#C6F367] px-7 py-4 text-sm font-bold text-[#102719] transition hover:-translate-y-1 hover:bg-[#b4e653]"
          >
            Find a Doctor
            <ArrowRight size={17} />
          </Link>
        </div>
      </section>
    </main>
  );
}