"use client";

import Image from "next/image";
import { BlogSectionApiItem } from "@/models/blog";
import { resolveApiImageUrl } from "@/shared/utils/imageUrl";

interface BlogSectionItemProps {
  section: BlogSectionApiItem;
  index: number;
}

export default function BlogSectionItem({
  section,
}: BlogSectionItemProps) {
  const hasImage = Boolean(section.imageUrl);
  const imageSrc = hasImage ? resolveApiImageUrl(section.imageUrl) : null;

  return (
    <section
      id={`section-${section.id}`}
      className="scroll-mt-28 pt-8 sm:pt-10 first:pt-6"
    >
      {/* Section image before or after depending on natural flow — Figma shows title, text, and rounded images */}
      {section.title && (
        <h2 className="font-heading text-xl sm:text-2xl lg:text-[26px] font-bold text-[#101C49] leading-snug mb-3">
          {section.title}
        </h2>
      )}

      {section.content && (
        <p className="font-sans text-sm sm:text-base text-[#5B6580] leading-[1.85] whitespace-pre-line mb-6">
          {section.content}
        </p>
      )}

      {hasImage && imageSrc && (
        <div className="relative w-full aspect-[16/10] min-h-[220px] sm:min-h-[300px] rounded-[18px] sm:rounded-[22px] overflow-hidden shadow-xs bg-slate-100">
          <Image
            src={imageSrc}
            alt={section.title || `Section ${section.sectionNumber}`}
            fill
            sizes="(max-width: 860px) 100vw, 760px"
            className="object-cover object-center"
          />
        </div>
      )}
    </section>
  );
}
