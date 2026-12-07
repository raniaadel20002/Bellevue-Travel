"use client";

import Image from "next/image";
import {
  FiArrowDown,
  FiArrowUp,
  FiEdit2,
  FiImage,
  FiTrash2,
} from "react-icons/fi";
import { HeroImageApiItem } from "@/models/heroImage";
import { resolveApiImageUrl } from "@/shared/utils/imageUrl";

interface HeroImagesTableProps {
  items: HeroImageApiItem[];
  isLoading: boolean;
  isReordering: boolean;
  onMove: (index: number, direction: "up" | "down") => void;
  onEdit: (item: HeroImageApiItem) => void;
  onDelete: (item: HeroImageApiItem) => void;
}

export default function HeroImagesTable({
  items,
  isLoading,
  isReordering,
  onMove,
  onEdit,
  onDelete,
}: HeroImagesTableProps) {
  if (isLoading) {
    return (
      <div className="bg-white rounded-2xl border border-[#101C49]/10 p-8 text-center text-xs text-gray-400">
        Loading hero images...
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="bg-white rounded-2xl border border-[#101C49]/10 p-12 text-center">
        <p className="text-sm font-bold text-[#101C49] mb-1">
          No Hero Images Found
        </p>
        <p className="text-xs text-gray-500">
          Click &quot;Add Hero Image&quot; above to upload your first hero slide.
        </p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl border border-[#101C49]/10 overflow-hidden shadow-xs">
      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs border-collapse">
          <thead>
            <tr className="border-b border-gray-100 bg-[#FAF7F2]/60 text-[#101C49] font-bold text-[11px] uppercase tracking-wider">
              <th className="py-3 px-4">Order</th>
              <th className="py-3 px-4">Preview & Details</th>
              <th className="py-3 px-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {items.map((item, idx) => {
              const imgSrc = item.imageUrl
                ? resolveApiImageUrl(item.imageUrl)
                : null;
              return (
                <tr key={item.id} className="hover:bg-[#FAF7F2]/30 transition">
                  <td className="py-3.5 px-4 whitespace-nowrap">
                    <div className="flex items-center gap-1.5">
                      <span className="w-7 h-7 rounded-lg bg-[#101C49] text-[#FDE61A] font-bold flex items-center justify-center">
                        {item.displayOrder}
                      </span>
                      <div className="flex flex-col gap-0.5">
                        <button
                          type="button"
                          onClick={() => onMove(idx, "up")}
                          disabled={idx === 0 || isReordering}
                          aria-label="Move up"
                          className="p-0.5 rounded text-gray-500 hover:text-[#101C49] disabled:opacity-30 cursor-pointer"
                        >
                          <FiArrowUp className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => onMove(idx, "down")}
                          disabled={idx === items.length - 1 || isReordering}
                          aria-label="Move down"
                          className="p-0.5 rounded text-gray-500 hover:text-[#101C49] disabled:opacity-30 cursor-pointer"
                        >
                          <FiArrowDown className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  </td>
                  <td className="py-3.5 px-4">
                    <div className="flex items-center gap-3.5">
                      <div className="relative w-24 h-16 rounded-xl bg-gray-100 overflow-hidden shrink-0 border border-gray-200">
                        {imgSrc ? (
                          <Image
                            src={imgSrc}
                            alt={item.title || "Hero Image"}
                            fill
                            className="object-cover"
                            unoptimized
                          />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center text-gray-300">
                            <FiImage className="w-5 h-5" />
                          </div>
                        )}
                      </div>
                      <div className="min-w-0 max-w-md">
                        <div className="font-bold text-[#101C49] text-sm truncate">
                          {item.title || "Untitled Hero Image"}
                        </div>
                        <p className="text-[11px] text-gray-500 line-clamp-2 mt-0.5">
                          {item.description || "No description"}
                        </p>
                      </div>
                    </div>
                  </td>
                  <td className="py-3.5 px-4 text-right whitespace-nowrap">
                    <div className="inline-flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => onEdit(item)}
                        className="p-2 rounded-lg text-gray-500 hover:text-[#101C49] hover:bg-gray-100 transition cursor-pointer"
                        aria-label={`Edit ${item.title}`}
                      >
                        <FiEdit2 className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => onDelete(item)}
                        className="p-2 rounded-lg text-gray-500 hover:text-red-600 hover:bg-red-50 transition cursor-pointer"
                        aria-label={`Delete ${item.title}`}
                      >
                        <FiTrash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
