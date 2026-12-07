"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { BlogApiItem, BlogSectionApiItem } from "@/models/blog";
import { useLocale } from "@/shared/providers/LocaleProvider";
import { resolveApiImageUrl } from "@/shared/utils/imageUrl";
import { buildBlogDetailsPath } from "@/shared/utils/slugify";

interface BlogDetailSidebarProps {
  sections: BlogSectionApiItem[];
  relatedBlogs: BlogApiItem[];
}

const FALLBACK_IMAGE = "/Blog/hero.png";

export default function BlogDetailSidebar({
  sections,
  relatedBlogs,
}: BlogDetailSidebarProps) {
  const { locale, dictionary } = useLocale();
  const detailDict = dictionary.blog.detail as unknown as Record<string, string>;

  const tocItems = [
    ...sections.map((sec, idx) => ({
      id: `section-${sec.id}`,
      number: idx + 1,
      title: sec.title || `Section ${idx + 1}`,
    })),
  ];

  const [activeId, setActiveId] = useState<string>(tocItems[0]?.id || "");

  const handleScrollTo = (id: string) => {
    setActiveId(id);
    if (typeof document !== "undefined") {
      const el = document.getElementById(id);
      el?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

 

  return (
    <aside className="space-y-6 lg:sticky lg:top-24">
      {/* Card 1: In This Guide */}
      <div className="bg-white rounded-[20px] sm:rounded-[24px] p-5 sm:p-6 border border-[#E3E9F7] shadow-[0px_4px_20px_0px_#101C490D]">
        <h2 className="font-heading text-lg sm:text-xl font-bold text-[#101C49] mb-4">
          {detailDict.inThisGuide || "In This Guide"}
        </h2>

        <ul className="space-y-2">
          {tocItems.map((item) => {
            const isActive = activeId === item.id;
            return (
              <li key={item.id}>
                <button
                  type="button"
                  onClick={() => handleScrollTo(item.id)}
                  className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-[12px] text-left text-xs sm:text-sm transition-colors cursor-pointer ${
                    isActive
                      ? "bg-[#EAF0FC] text-[#1A3399] font-semibold"
                      : "text-[#5B6580] hover:bg-slate-50 hover:text-[#101C49] font-medium"
                  }`}
                >
                  <span
                    className={`w-5 h-5 rounded-full text-[11px] font-bold flex items-center justify-center shrink-0 ${
                      isActive
                        ? "bg-white text-[#1A3399] shadow-xs"
                        : "bg-slate-100 text-[#5B6580]"
                    }`}
                  >
                    {item.number}
                  </span>
                  <span className="line-clamp-1">{item.title}</span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>

      {/* Card 2: Related Articles */}
      {relatedBlogs.length > 0 && (
        <div className="bg-white rounded-[20px] sm:rounded-[24px] p-5 sm:p-6 border border-[#E3E9F7] shadow-[0px_4px_20px_0px_#101C490D]">
          <h2 className="font-heading text-lg sm:text-xl font-bold text-[#101C49] mb-4">
            {detailDict.relatedArticles || "Related Articles"}
          </h2>

          <div className="space-y-4">
            {relatedBlogs.map((post) => {
              const thumb = post.imageUrl
                ? resolveApiImageUrl(post.imageUrl)
                : FALLBACK_IMAGE;
              const href = buildBlogDetailsPath(locale, post.id, post.title);


              return (
                <Link
                  key={post.id}
                  href={href}
                  className="flex items-center gap-3.5 group"
                >
                  <div className="relative w-16 h-16 rounded-[12px] overflow-hidden shrink-0 bg-slate-100">
                    <Image
                      src={thumb}
                      alt={post.title}
                      fill
                      sizes="64px"
                      className="object-cover object-center group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <h3 className="font-heading text-sm font-bold text-[#101C49] group-hover:text-[#1A3399] transition-colors line-clamp-2 leading-snug">
                      {post.title}
                    </h3>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      )}
    </aside>
  );
}
