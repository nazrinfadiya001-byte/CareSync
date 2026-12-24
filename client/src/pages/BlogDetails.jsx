import { Link, useParams } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  CalendarDays,
  Clock,
  HeartPulse,
  Stethoscope,
  BookOpen,
  CheckCircle2,
} from "lucide-react";
import { blogs } from "./Blog";

export default function BlogDetails() {
  const { id } = useParams();

  const blog = blogs.find((item) => item.id === Number(id));

  if (!blog) {
    return (
      <main className="flex min-h-[70vh] items-center justify-center bg-[#F5F7F5] px-5">
        <div className="max-w-md rounded-3xl bg-white p-10 text-center shadow-lg">
          <BookOpen className="mx-auto text-[#087F6C]" size={45} />

          <h1 className="mt-5 text-2xl font-bold text-[#102719]">
            Article Not Found
          </h1>

          <p className="mt-3 text-sm leading-7 text-gray-500">
            Sorry, we could not find the article you are looking for.
          </p>

          <Link
            to="/blog"
            className="mt-7 inline-flex items-center gap-2 rounded-xl bg-[#087F6C] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#065F52]"
          >
            <ArrowLeft size={17} />
            Back to Blog
          </Link>
        </div>
      </main>
    );
  }

  const relatedBlogs = blogs
    .filter(
      (item) =>
        item.category === blog.category && item.id !== blog.id
    )
    .slice(0, 2);

  return (
    <main className="min-h-screen bg-[#F5F7F5] text-[#102719]">
      {/* ARTICLE HERO */}
      <section className="relative overflow-hidden bg-[#102719] px-5 pb-16 pt-10 text-white md:pb-24">
        <div className="absolute -right-20 -top-20 h-80 w-80 rounded-full bg-[#C6F367]/10 blur-3xl" />
        <div className="absolute -bottom-28 -left-20 h-80 w-80 rounded-full bg-[#087F6C]/20 blur-3xl" />

        <div className="relative mx-auto max-w-6xl">
          <Link
            to="/blog"
            className="inline-flex items-center gap-2 text-sm font-medium text-gray-300 transition hover:text-[#C6F367]"
          >
            <ArrowLeft size={17} />
            Back to Blog
          </Link>

          <div className="mt-10 max-w-4xl">
            <span className="inline-flex rounded-full bg-[#C6F367] px-4 py-2 text-xs font-bold text-[#102719]">
              {blog.category}
            </span>

            <h1 className="mt-6 text-3xl font-bold leading-tight md:text-5xl lg:text-6xl">
              {blog.title}
            </h1>

            <p className="mt-6 max-w-2xl text-sm leading-7 text-gray-300 md:text-base">
              {blog.description}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-4 text-xs text-gray-300">
              <span className="flex items-center gap-2">
                <CalendarDays size={16} className="text-[#C6F367]" />
                {blog.date}
              </span>

              <span className="flex items-center gap-2">
                <Clock size={16} className="text-[#C6F367]" />
                {blog.readTime}
              </span>

              <span className="flex items-center gap-2">
                <Stethoscope size={16} className="text-[#C6F367]" />
                {blog.author}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* ARTICLE IMAGE */}
      <section className="relative z-10 -mt-5 px-5 md:-mt-10">
        <div className="mx-auto max-w-6xl overflow-hidden rounded-3xl shadow-xl">
          <img
            src={blog.image}
            alt={blog.title}
            className="h-[260px] w-full object-cover sm:h-[380px] md:h-[480px]"
          />
        </div>
      </section>

      {/* ARTICLE CONTENT */}
      <section className="px-5 py-14 md:py-20">
        <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[minmax(0,1fr)_300px]">
          {/* MAIN ARTICLE */}
          <article className="min-w-0">
            {/* AUTHOR CARD */}
            <div className="flex flex-wrap items-center justify-between gap-5 rounded-2xl border border-gray-100 bg-white p-5 shadow-sm md:p-6">
              <div className="flex items-center gap-4">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#EAF5EF] text-[#087F6C]">
                  <Stethoscope size={26} />
                </div>

                <div>
                  <p className="font-bold text-[#102719]">
                    {blog.author}
                  </p>
                  <p className="mt-1 text-xs text-gray-400">
                    CareSync Medical Expert
                  </p>
                </div>
              </div>

              <div className="rounded-xl bg-[#EAF5EF] px-4 py-3 text-xs font-semibold text-[#087F6C]">
                Health & Wellness
              </div>
            </div>

            {/* INTRODUCTION */}
            <div className="mt-9 rounded-2xl border-l-4 border-[#C6F367] bg-white p-6 shadow-sm md:p-8">
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#087F6C]">
                Introduction
              </span>

              <p className="mt-4 text-sm leading-8 text-gray-600 md:text-base">
                {blog.description}
              </p>
            </div>

            {/* CONTENT SECTIONS */}
            <div className="mt-10 space-y-10">
              {blog.content.map((section, index) => (
                <section
                  key={`${blog.id}-${index}`}
                  id={`section-${index + 1}`}
                  className="scroll-mt-28"
                >
                  <div className="flex items-start gap-4">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#C6F367] text-sm font-bold text-[#102719]">
                      {String(index + 1).padStart(2, "0")}
                    </div>

                    <div className="min-w-0 flex-1">
                      <h2 className="text-xl font-bold leading-snug text-[#102719] md:text-2xl">
                        {section.heading}
                      </h2>

                      <p className="mt-4 text-sm leading-8 text-gray-600 md:text-base">
                        {section.text}
                      </p>
                    </div>
                  </div>
                </section>
              ))}
            </div>

            {/* HEALTH NOTE */}
            <div className="mt-12 flex gap-4 rounded-2xl bg-[#EAF5EF] p-6 md:p-7">
              <CheckCircle2
                size={24}
                className="mt-1 shrink-0 text-[#087F6C]"
              />

              <div>
                <h3 className="font-bold text-[#102719]">
                  A Note from CareSync
                </h3>

                <p className="mt-2 text-sm leading-7 text-gray-600">
                  This article is for general educational purposes. For
                  personal medical advice, diagnosis, or treatment, please
                  consult a qualified healthcare professional.
                </p>
              </div>
            </div>

            {/* BOTTOM CTA */}
            <div className="mt-12 rounded-3xl bg-[#102719] px-7 py-10 text-center text-white md:px-12">
              <HeartPulse
                className="mx-auto text-[#C6F367]"
                size={34}
              />

              <h2 className="mt-5 text-2xl font-bold md:text-3xl">
                Your Health Matters
              </h2>

              <p className="mx-auto mt-3 max-w-lg text-sm leading-7 text-gray-300">
                Take the next step towards better health. Connect with
                experienced doctors through CareSync.
              </p>

              <Link
                to="/doctors"
                className="mt-7 inline-flex items-center gap-2 rounded-xl bg-[#C6F367] px-7 py-4 text-sm font-bold text-[#102719] transition hover:-translate-y-1 hover:bg-white"
              >
                Find a Doctor
                <ArrowRight size={17} />
              </Link>
            </div>
          </article>

          {/* SIDEBAR */}
          <aside className="space-y-6">
            {/* TABLE OF CONTENTS */}
            <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm lg:sticky lg:top-24">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#EAF5EF] text-[#087F6C]">
                  <BookOpen size={20} />
                </div>

                <h3 className="font-bold text-[#102719]">
                  In This Article
                </h3>
              </div>

              <div className="mt-6 space-y-4">
                {blog.content.map((section, index) => (
                  <a
                    key={index}
                    href={`#section-${index + 1}`}
                    className="flex items-start gap-3 text-sm text-gray-500 transition hover:text-[#087F6C]"
                  >
                    <span className="font-bold text-[#087F6C]">
                      {String(index + 1).padStart(2, "0")}
                    </span>

                    <span>{section.heading}</span>
                  </a>
                ))}
              </div>

              <div className="mt-7 border-t border-gray-100 pt-6">
                <p className="text-xs leading-6 text-gray-400">
                  Take your time and explore each section for helpful
                  health and wellness information.
                </p>

                <Link
                  to="/blog"
                  className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-[#087F6C] transition hover:text-[#102719]"
                >
                  Explore All Articles
                  <ArrowRight size={16} />
                </Link>
              </div>
            </div>
          </aside>
        </div>
      </section>

      {/* RELATED ARTICLES */}
      {relatedBlogs.length > 0 && (
        <section className="border-t border-gray-100 bg-white px-5 py-14 md:py-20">
          <div className="mx-auto max-w-6xl">
            <div className="mb-9">
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#087F6C]">
                Keep Reading
              </span>

              <h2 className="mt-2 text-3xl font-bold text-[#102719]">
                Related Articles
              </h2>

              <p className="mt-2 text-sm text-gray-500">
                Explore more articles from the same category.
              </p>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
              {relatedBlogs.map((item) => (
                <article
                  key={item.id}
                  className="group overflow-hidden rounded-2xl border border-gray-100 bg-[#F5F7F5] transition hover:-translate-y-1 hover:shadow-lg"
                >
                  <div className="h-48 overflow-hidden">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                    />
                  </div>

                  <div className="p-6">
                    <span className="text-xs font-bold text-[#087F6C]">
                      {item.category}
                    </span>

                    <h3 className="mt-3 text-lg font-bold leading-7 text-[#102719]">
                      {item.title}
                    </h3>

                    <p className="mt-3 text-sm leading-6 text-gray-500">
                      {item.description}
                    </p>

                    <Link
                      to={`/blog/${item.id}`}
                      className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-[#087F6C] transition hover:text-[#102719]"
                    >
                      Read Article
                      <ArrowRight
                        size={16}
                        className="transition group-hover:translate-x-1"
                      />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}
    </main>
  );
}