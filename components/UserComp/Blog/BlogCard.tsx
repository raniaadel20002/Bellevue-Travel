"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion, useReducedMotion } from "framer-motion";
import { FiArrowRight } from "react-icons/fi";
import { BlogApiItem } from "@/models/blog";
import { useLocale } from "@/shared/providers/LocaleProvider";
import { resolveApiImageUrl } from "@/shared/utils/imageUrl";
import { buildBlogDetailsPath } from "@/shared/utils/slugify";

const BRAND_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

import NoImagesPlaceholder from "@/components/UserComp/Common/NoImagesPlaceholder";

interface BlogCardProps {
  post: BlogApiItem;
  index?: number;
  onRead?: (post: BlogApiItem) => void;
}

function getBlogTag(post: BlogApiItem, tags: Record<string, string>): string {
  const text = `${post.title || ""} ${post.content || ""}`.toLowerCase();

  if (
    text.includes("dive") ||
    text.includes("scuba") ||
    text.includes("reef") ||
    text.includes("snorkeling")
  ) {
    return tags.diving;
  }
  if (
    text.includes("cairo") ||
    text.includes("pyramid") ||
    text.includes("culture") ||
    text.includes("museum") ||
    text.includes("temple") ||
    text.includes("luxor")
  ) {
    return tags.culture;
  }
  if (
    text.includes("time") ||
    text.includes("when") ||
    text.includes("season") ||
    text.includes("tip") ||
    text.includes("weather")
  ) {
    return tags.tips;
  }

  return tags.travel;
}


export default function BlogCard({ post, index = 0, onRead }: BlogCardProps) {
  const { locale, dictionary } = useLocale();
  const router = useRouter();
  const shouldReduce = useReducedMotion();

  const imageSrc = post.imageUrl
    ? resolveApiImageUrl(post.imageUrl)
    : "";

  const detailsPath = buildBlogDetailsPath(locale, post.id, post.title);
  const tag = getBlogTag(post, dictionary.blog.card.tags);

  const cardVariant = {
    initial: { opacity: 0, y: shouldReduce ? 0 : 20 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "-60px" },
    transition: {
      duration: shouldReduce ? 0.1 : 0.45,
      delay: shouldReduce ? 0 : Math.min(index * 0.08, 0.4),
      ease: BRAND_EASE,
    },
  };

  const handleClick = () => {
    if (onRead) {
      onRead(post);
    } else {
      router.push(detailsPath);
    }
  };

  return (
    <motion.article
      {...cardVariant}
      onClick={handleClick}
      whileHover={shouldReduce ? undefined : { y: -5 }}
      className="group bg-white rounded-[20px] sm:rounded-[24px] overflow-hidden shadow-[0px_8px_24px_0px_rgba(1,62,81,0.08)] hover:shadow-xl transition-all duration-300 flex flex-col justify-between cursor-pointer border border-slate-100"
    >
      <div>
        {/* Cover Image */}
        <div className="relative w-full aspect-[16/10] overflow-hidden bg-slate-100">
          {imageSrc ? (
            <Image
              src={imageSrc}
              alt={post.title}
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              className="object-cover object-center group-hover:scale-105 transition-transform duration-500"
            />
          ) : (
            <NoImagesPlaceholder />
          )}
        </div>

        {/* Content Body */}
        <div className="p-5 sm:p-6">
          {/* Eyebrow: TAG · X MIN READ */}
          <div className="flex items-center gap-1.5 text-[11px] font-bold text-[#888888] tracking-wider mb-2.5 font-sans">
            <span>{tag}</span>
          </div>

          {/* Title */}
          <Link
            href={detailsPath}
            onClick={(e) => e.stopPropagation()}
            className="block"
          >
            <h3 className="font-heading text-xl sm:text-[22px] font-bold text-[#101C49] leading-[1.25] mb-2.5 transition-colors line-clamp-3">
              {post.title}
            </h3>
          </Link>

          {/* Excerpt */}
          <p className="font-sans text-xs sm:text-sm text-[#888888] leading-relaxed line-clamp-3">
            {post.content}
          </p>
        </div>
      </div>

      {/* Read More Footer */}
      <div className="px-5 sm:px-6 pb-5 sm:pb-6 pt-2">
        <Link
          href={detailsPath}
          onClick={(e) => {
            e.stopPropagation();
            if (onRead) onRead(post);
          }}
          className="w-full font-sans text-xs sm:text-sm font-bold text-[#101C49] inline-flex items-center gap-1.5 transition-colors cursor-pointer justify-end"
        >
          <span>{dictionary.blog.card.readMore}</span>
          <FiArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
        </Link>
      </div>
    </motion.article>
  );
}
