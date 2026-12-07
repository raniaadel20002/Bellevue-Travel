"use client";

import Image from "next/image";
import Link from "next/link";
import { FiLink2, FiShare2 } from "react-icons/fi";
import { toast } from "sonner";
import { BlogApiItem } from "@/models/blog";
import { resolveApiImageUrl } from "@/shared/utils/imageUrl";
import { useLocale } from "@/shared/providers/LocaleProvider";

import NoImagesPlaceholder from "@/components/UserComp/Common/NoImagesPlaceholder";

interface BlogDetailHeroProps {
  blog: BlogApiItem;
  tag: string;
  backHref: string;
}

function formatPublishDate(dateStr?: string | null, locale = "en"): string | null {
  if (!dateStr) return null;
  const parsed = new Date(dateStr);
  if (Number.isNaN(parsed.getTime())) return null;
  return new Intl.DateTimeFormat(locale, {
    month: "long",
    day: "numeric",
    year: "numeric",
  }).format(parsed);
}

export default function BlogDetailHero({
  blog,
  tag,
  backHref,
}: BlogDetailHeroProps) {
  const { locale, dictionary } = useLocale();
  const detailDict = dictionary.blog.detail as unknown as Record<string, string>;

  const imageSrc = blog.imageUrl
    ? resolveApiImageUrl(blog.imageUrl)
    : "";

  const formattedDate = formatPublishDate(blog.createdAt, locale);

  const handleCopyLink = () => {
    if (typeof window !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href);
      toast.success(detailDict.linkCopied || "Link copied to clipboard");
    }
  };

  const handleShare = async () => {
    if (typeof window === "undefined") return;
    if (navigator.share) {
      try {
        await navigator.share({
          title: blog.title,
          url: window.location.href,
        });
        return;
      } catch {
        // Fallback to copy link if user cancels or share fails
      }
    }
    handleCopyLink();
  };

  return (
    <header className="max-w-[1160px] mx-auto px-4 sm:px-6 lg:px-8 pt-6 sm:pt-10">
      {/* Breadcrumb */}
      <nav
        aria-label="Breadcrumb"
        className="flex flex-wrap items-center gap-2 text-xs sm:text-sm font-medium text-[#5B6580] mb-4 sm:mb-5"
      >
        <Link href={`/${locale}`} className="hover:text-[#101C49] transition-colors">
          {detailDict.breadcrumbHome || "Home"}
        </Link>
        <span className="text-slate-400">&rsaquo;</span>
        <Link href={backHref} className="hover:text-[#101C49] transition-colors">
          {detailDict.breadcrumbBlog || "Blog"}
        </Link>
        <span className="text-slate-400">&rsaquo;</span>
        <span className="text-[#1A3399] font-semibold line-clamp-3">
          {blog.title}
        </span>
      </nav>

      {/* Editorial Title */}
      <h1 className="font-heading text-3xl sm:text-4xl lg:text-[48px] font-bold text-[#101C49] leading-[1.15] tracking-tight mb-3 sm:mb-4">
        {blog.title}
      </h1>

      {/* Meta & Share Row */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6 sm:mb-8">
        <div className="flex items-center gap-2.5 text-xs sm:text-sm text-[#5B6580] font-sans">
          <span className="w-1.5 h-1.5 rounded-full bg-[#1A3399]" aria-hidden="true" />
          <span>{formattedDate || tag}</span>
        </div>

        <div className="flex items-center gap-2">
          <span className="font-sans text-xs font-extrabold text-[#5B6580] mr-1">
            {detailDict.share || "Share"}
          </span>
          <button
            type="button"
            onClick={handleCopyLink}
            aria-label="Copy article link"
            className="w-8 h-8 rounded-full bg-white border border-slate-200/90 text-[#1A3399] flex items-center justify-center hover:border-[#1A3399] hover:text-[#1A3399] transition-colors cursor-pointer shadow-xs"
          >
            <FiLink2 className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={handleShare}
            aria-label="Share article"
            className="w-8 h-8 rounded-full bg-white border border-slate-200/90 text-[#1A3399] flex items-center justify-center hover:border-[#1A3399] hover:text-[#1A3399] transition-colors cursor-pointer shadow-xs"
          >
            <FiShare2 className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Contained Featured Cover Image */}
      <div className="relative w-full aspect-[16/8] sm:aspect-[16/7.5] min-h-[240px] sm:min-h-[380px] lg:min-h-[440px] rounded-[24px] overflow-hidden bg-slate-100">
        {imageSrc ? (
          <Image
            src={imageSrc}
            alt={blog.title}
            fill
            priority
            sizes="(max-width: 1160px) 100vw, 1160px"
            className="object-cover object-center"
          />
        ) : (
          <NoImagesPlaceholder />
        )}
      </div>
    </header>
  );
}
