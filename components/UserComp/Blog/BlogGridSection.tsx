"use client";

import { useState, useEffect } from "react";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";
import { useLocale } from "@/shared/providers/LocaleProvider";
import { localeToBackendLanguage } from "@/shared/utils/localeToBackendLanguage";
import { useBlogsQuery } from "@/features/blogs/useBlogs";
import BlogCard from "./BlogCard";
import { LoadingState, ErrorState, EmptyState } from "./BlogStates";

const PAGE_SIZE = 6;

export default function BlogGridSection() {
  const { locale, dictionary } = useLocale();
  const [currentPage, setCurrentPage] = useState(1);
  const [maxKnownPage, setMaxKnownPage] = useState(1);

  const backendLanguage = localeToBackendLanguage(locale);

  const {
    data: blogs = [],
    isLoading,
    isError,
  } = useBlogsQuery({
    PageNumber: currentPage,
    PageSize: PAGE_SIZE,
    language: backendLanguage,
  });

  const { data: nextPageBlogs = [] } = useBlogsQuery({
    PageNumber: currentPage + 1,
    PageSize: PAGE_SIZE,
    language: backendLanguage,
  });

  const hasNextPage = blogs.length === PAGE_SIZE && nextPageBlogs.length > 0;

  useEffect(() => {
    setCurrentPage(1);
    setMaxKnownPage(1);
  }, [locale]);

  useEffect(() => {
    const nextMax = hasNextPage ? currentPage + 1 : currentPage;
    setMaxKnownPage((prev) => Math.max(prev, nextMax));
  }, [currentPage, hasNextPage]);

  const handlePageChange = (page: number) => {
    if (page < 1 || page === currentPage) return;
    setCurrentPage(page);
    if (typeof window !== "undefined") {
      const el = document.getElementById("blog-grid");
      el?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const pageNumbers = Array.from({ length: maxKnownPage }, (_, i) => i + 1);

  return (
    <section
      id="blog-grid"
      className="w-full bg-[#F7F8FC] py-12 sm:py-16 lg:py-20"
    >
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-16">
        {/* Initial Loading Skeletons */}
        {isLoading && <LoadingState count={PAGE_SIZE} />}

        {/* Error State */}
        {isError && !isLoading && <ErrorState dict={dictionary.blog.states} />}

        {/* Empty State */}
        {!isLoading && !isError && blogs.length === 0 && (
          <EmptyState dict={dictionary.blog.states} />
        )}

        {/* Blog Cards Grid */}
        {!isLoading && !isError && blogs.length > 0 && (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
              {blogs.map((post, index) => (
                <BlogCard key={post.id} post={post} index={index} />
              ))}
            </div>

            {/* Pagination Controls */}
            <nav
              aria-label="Blog pagination"
              className="mt-12 sm:mt-14 flex items-center justify-center gap-2"
            >
              <button
                type="button"
                onClick={() => handlePageChange(currentPage - 1)}
                disabled={currentPage <= 1}
                aria-label="Previous page"
                className="w-9 h-9 rounded-full bg-white border border-slate-200/90 text-[#101C49] flex items-center justify-center hover:bg-slate-50 transition-colors disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer shadow-xs"
              >
                <FiChevronLeft className="w-4 h-4" />
              </button>

              {pageNumbers.map((page) => {
                const isActive = page === currentPage;
                return (
                  <button
                    key={page}
                    type="button"
                    onClick={() => handlePageChange(page)}
                    aria-current={isActive ? "page" : undefined}
                    className={`w-9 h-9 rounded-full text-xs sm:text-sm flex items-center justify-center transition-colors cursor-pointer ${
                      isActive
                        ? "bg-[#101C49] text-white font-bold shadow-sm"
                        : "bg-white border border-slate-200/90 text-[#101C49] hover:bg-slate-50 font-medium shadow-xs"
                    }`}
                  >
                    {page}
                  </button>
                );
              })}

              <button
                type="button"
                onClick={() => handlePageChange(currentPage + 1)}
                disabled={!hasNextPage}
                aria-label="Next page"
                className="w-9 h-9 rounded-full bg-white border border-slate-200/90 text-[#101C49] flex items-center justify-center hover:bg-slate-50 transition-colors disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer shadow-xs"
              >
                <FiChevronRight className="w-4 h-4" />
              </button>
            </nav>
          </>
        )}
      </div>
    </section>
  );
}
