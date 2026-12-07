"use client";

import Link from "next/link";
import { FiArrowLeft } from "react-icons/fi";
import { useBlogDetailQuery, useBlogsQuery } from "@/features/blogs/useBlogs";
import { BlogSectionApiItem } from "@/models/blog";
import { useLocale } from "@/shared/providers/LocaleProvider";
import { localeToBackendLanguage } from "@/shared/utils/localeToBackendLanguage";
import { parseNumericIdFromSlug } from "@/shared/utils/slugify";
import BlogDetailHero from "./BlogDetailHero";
import BlogSectionItem from "./BlogSectionItem";
import BlogDetailSidebar from "./BlogDetailSidebar";

interface BlogDetailPageProps {
  slug: string;
  locale: string;
}

function getBlogMeta(
  title: string,
  content: string,
  tags: Record<string, string>,
): { tag: string } {
  const text = `${title} ${content}`.toLowerCase();
  let tag = tags.travel || "TRAVEL";

  if (
    text.includes("dive") ||
    text.includes("scuba") ||
    text.includes("reef") ||
    text.includes("snorkeling")
  ) {
    tag = tags.diving || "DIVING";
  } else if (
    text.includes("cairo") ||
    text.includes("pyramid") ||
    text.includes("culture") ||
    text.includes("museum") ||
    text.includes("temple") ||
    text.includes("luxor")
  ) {
    tag = tags.culture || "CULTURE";
  } else if (
    text.includes("time") ||
    text.includes("when") ||
    text.includes("season") ||
    text.includes("tip") ||
    text.includes("weather")
  ) {
    tag = tags.tips || "TIPS";
  }

  return { tag };
}

function BlogDetailSkeleton() {
  return (
    <div className="animate-pulse max-w-[1160px] mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-16">
      <div className="h-4 bg-slate-200 rounded w-48 mb-5" />
      <div className="h-12 bg-slate-200 rounded w-4/5 mb-4" />
      <div className="h-4 bg-slate-200 rounded w-36 mb-8" />
      <div className="w-full h-[260px] sm:h-[400px] bg-slate-200 rounded-[24px] mb-10" />
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-8 bg-white rounded-[24px] p-8 space-y-4">
          <div className="h-4 bg-slate-200 rounded w-full" />
          <div className="h-4 bg-slate-200 rounded w-5/6" />
          <div className="h-4 bg-slate-200 rounded w-4/6" />
          <div className="w-full h-[240px] bg-slate-200 rounded-2xl mt-6" />
        </div>
        <div className="lg:col-span-4 space-y-6">
          <div className="bg-white rounded-[24px] p-6 h-56" />
          <div className="bg-white rounded-[24px] p-6 h-64" />
        </div>
      </div>
    </div>
  );
}

export default function BlogDetailPage({ slug, locale }: BlogDetailPageProps) {
  const { dictionary: dict } = useLocale();
  const blogId = parseNumericIdFromSlug(slug);
  const backHref = `/${locale}/blog`;
  const backendLanguage = localeToBackendLanguage(locale);

  const {
    data: blog,
    isLoading,
    isError,
  } = useBlogDetailQuery(blogId ?? undefined, backendLanguage);

  const { data: allBlogs } = useBlogsQuery({
    PageSize: 6,
    language: backendLanguage,
  });

  const relatedBlogs = (allBlogs ?? [])
    .filter((b) => b.id !== blogId)
    .slice(0, 3);

  const sortedSections: BlogSectionApiItem[] = blog?.blogSections
    ? [...blog.blogSections].sort((a, b) => a.sectionNumber - b.sectionNumber)
    : [];

  const tag = blog
    ? getBlogMeta(
      blog.title,
      blog.content,
      dict.blog.card.tags,
    ).tag
    : dict.blog.card.tags.travel;

  if (isLoading) {
    return (
      <main className="min-h-screen bg-[#F7F8FC]">
        <BlogDetailSkeleton />
      </main>
    );
  }

  if (isError || !blog) {
    return (
      <main className="min-h-screen bg-[#F7F8FC] flex flex-col items-center justify-center px-4 py-20 text-center">
        <p className="font-heading text-3xl sm:text-4xl font-bold text-[#101C49] mb-4">
          {dict.blog.detail.notFoundTitle}
        </p>
        <p className="font-sans text-[#5B6580] mb-8 max-w-sm">
          {dict.blog.detail.notFoundDesc}
        </p>
        <Link
          href={backHref}
          className="inline-flex items-center gap-2 font-sans text-sm font-semibold text-white bg-[#1A3399] hover:bg-[#101C49] transition-colors px-6 py-3 rounded-full"
        >
          <FiArrowLeft className="w-4 h-4" />
          {dict.blog.detail.backToBlog}
        </Link>
      </main>
    );
  }

  return (
    <article className="min-h-screen bg-[#F7F8FC] pb-16 sm:pb-20">
      {/* 1. Contained Breadcrumb, Title, Share & Featured Image */}
      <BlogDetailHero
        blog={blog}
        tag={tag}
        backHref={backHref}
      />

      {/* 2. 2-Column Editorial Layout */}
      <div className="max-w-[1160px] mx-auto px-4 sm:px-6 lg:px-8 pt-8 sm:pt-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Main Article Card + Comment Form */}
          <div className="lg:col-span-8 space-y-8">
            <div className="bg-white rounded-[24px] sm:rounded-[28px] p-6 sm:p-8 lg:p-10 border border-[#E3E9F7] shadow-[0px_4px_20px_0px_#101C490D]">
              {blog.content && (
                <p className="font-sans text-sm sm:text-base text-[#5B6580] leading-[1.85] whitespace-pre-line">
                  {blog.content}
                </p>
              )}

              {sortedSections.length > 0 && (
                <div className="divide-y divide-slate-100">
                  {sortedSections.map((section, idx) => (
                    <BlogSectionItem
                      key={section.id}
                      section={section}
                      index={idx}
                    />
                  ))}
                </div>
              )}
            </div>


          </div>

          {/* Right Column: Sticky Guide & Related Articles Sidebar */}
          <div className="lg:col-span-4 self-stretch">
            <BlogDetailSidebar
              sections={sortedSections}
              relatedBlogs={relatedBlogs}
            />
          </div>
        </div>
      </div>
    </article>
  );
}
