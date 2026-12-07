
"use client";

import Link from "next/link";
import { FiArrowRight } from "react-icons/fi";
import { useLocale } from "@/shared/providers/LocaleProvider";
import { useBlogsQuery } from "@/features/blogs/useBlogs";
import BlogCard from "@/components/UserComp/Blog/BlogCard";

export default function BlogSection() {
  const { locale, dictionary } = useLocale();
  const t = dictionary.blog;

  const { data: blogs = [], isLoading } = useBlogsQuery({
    PageNumber: 1,
    PageSize: 100,
    language: locale,
  });

  return (
    <section
      id="blog"
      className="relative w-full py-6 sm:py-8 lg:py-10 bg-[#101C49] overflow-hidden"
    >
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-16">

        {/* Section Heading */}
        <div className="text-center mb-10 sm:mb-12 lg:mb-14">
          <h2 className="font-heading italic text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight leading-tight">
            {t.hero.heading}
          </h2>
        </div>

        {/* Loading Skeletons */}
        {isLoading && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7 lg:gap-8">
            {[1, 2, 3].map((idx) => (
              <div
                key={idx}
                className="bg-white/10 rounded-[24px] sm:rounded-[28px] overflow-hidden h-[380px] animate-pulse"
              />
            ))}
          </div>
        )}

        {/* Empty State */}
        {!isLoading && blogs.length === 0 && (
          <div className="text-center py-12" />
        )}

        {/* Backend Blogs */}
        {!isLoading && blogs.length > 0 && (
          <div
            className={
              blogs.length <= 3
                ? "flex flex-wrap justify-center gap-6 sm:gap-7 lg:gap-8"
                : "flex flex-nowrap gap-6 sm:gap-7 lg:gap-8 overflow-x-auto pb-4 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden"
            }
          >
            {blogs.map((post) => (
              <div
                key={post.id}
                className={
                  blogs.length <= 3
                    ? "w-full md:w-[calc((100%-28px)/2)] lg:w-[calc((100%-64px)/3)]"
                    : "shrink-0 w-[85%] sm:w-[70%] md:w-[46%] lg:w-[calc((100%-64px)/3)]"
                }
              >
                <BlogCard post={post} />
              </div>
            ))}
          </div>
        )}

        {/* Read All Articles Button */}
        {!isLoading && blogs.length > 0 && (
          <div className="mt-10 sm:mt-12 flex justify-center">
            <Link
              href={`/${locale}/blog`}
              className="inline-flex items-center justify-center gap-2 px-9 py-4 rounded-full border-2 border-white text-white font-sans font-semibold text-sm sm:text-base hover:bg-white hover:text-[#101C49] transition-all duration-300"
            >
              <span>{t.card.readMore}</span>
              <FiArrowRight className="text-base" />
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
