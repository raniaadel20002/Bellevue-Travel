"use client";

import { useMemo, useState } from "react";
import { FiPlus, FiSearch } from "react-icons/fi";
import AdminShell from "@/components/adminComp/Common/AdminShell";
import { HeroImageApiItem } from "@/models/heroImage";
import {
  useDeleteHeroImageMutation,
  useHeroImagesQuery,
  useReorderHeroImagesMutation,
} from "@/features/heroImages/useHeroImages";
import { extractErrorMessage } from "@/shared/utils/errorHandler";
import HeroImagesTable from "./HeroImagesTable";
import HeroImageFormDrawer from "./HeroImageFormDrawer";

export default function AdminHeroImagesPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [drawerState, setDrawerState] = useState<{
    isOpen: boolean;
    mode: "create" | "edit";
    item: HeroImageApiItem | null;
  }>({ isOpen: false, mode: "create", item: null });

  const heroQuery = useHeroImagesQuery({
    pageNumber: 1,
    pageSize: 50,
    language: "EN",
  });
  const reorderMutation = useReorderHeroImagesMutation();
  const deleteMutation = useDeleteHeroImageMutation();

  const sortedItems = useMemo(() => {
    const raw = [...(heroQuery.data || [])].sort(
      (a, b) => a.displayOrder - b.displayOrder
    );
    const q = searchQuery.trim().toLowerCase();
    if (!q) return raw;
    return raw.filter(
      (item) =>
        item.title?.toLowerCase().includes(q) ||
        item.description?.toLowerCase().includes(q)
    );
  }, [heroQuery.data, searchQuery]);

  const handleMove = async (index: number, direction: "up" | "down") => {
    const targetIndex = direction === "up" ? index - 1 : index + 1;
    if (targetIndex < 0 || targetIndex >= sortedItems.length) return;

    const reordered = [...sortedItems];
    const [moved] = reordered.splice(index, 1);
    reordered.splice(targetIndex, 0, moved);

    await reorderMutation.mutateAsync({
      imageOrders: reordered.map((item, idx) => ({
        imageId: item.id,
        record: idx + 1,
      })),
    });
  };

  const handleDelete = async (item: HeroImageApiItem) => {
    if (!window.confirm(`Delete "${item.title || "Hero Image"}"?`)) return;
    await deleteMutation.mutateAsync(item.id);
  };

  return (
    <AdminShell
      eyebrow="Home Page Showcase"
      title="Hero Images"
      subtitle="Manage localized hero images and their display order on the Home Page."
      action={
        <button
          type="button"
          onClick={() =>
            setDrawerState({ isOpen: true, mode: "create", item: null })
          }
          className="inline-flex items-center gap-2 bg-[#101C49] hover:bg-[#1A3399] text-white px-5 py-2.5 rounded-xl font-sans text-xs font-bold uppercase tracking-wider transition shadow-sm cursor-pointer"
        >
          <FiPlus className="w-4 h-4 text-[#FDE61A]" />
          <span>Add Hero Image</span>
        </button>
      }
    >
      <div className="space-y-6">
        <div className="bg-white rounded-[20px] p-4 sm:p-5 shadow-xs border border-[#101C49]/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="relative w-full sm:max-w-md">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search hero image title or description..."
              className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-gray-200 bg-[#FAF7F2]/50 text-xs sm:text-sm text-[#101C49] focus:outline-none focus:border-[#101C49]"
            />
            <FiSearch className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          </div>
          <div className="text-xs font-semibold text-[#101C49] bg-[#FAF7F2] px-3.5 py-2 rounded-xl border border-[#101C49]/10">
            Total Slides: <span className="font-bold">{sortedItems.length}</span>
          </div>
        </div>

        {heroQuery.isError && (
          <div className="p-4 rounded-xl border border-red-200 bg-red-50 text-xs font-semibold text-red-700">
            {extractErrorMessage(heroQuery.error, "Failed to load hero images.")}
          </div>
        )}

        <HeroImagesTable
          items={sortedItems}
          isLoading={heroQuery.isLoading}
          isReordering={reorderMutation.isPending}
          onMove={handleMove}
          onEdit={(item) => setDrawerState({ isOpen: true, mode: "edit", item })}
          onDelete={handleDelete}
        />

        <HeroImageFormDrawer
          isOpen={drawerState.isOpen}
          mode={drawerState.mode}
          item={drawerState.item}
          nextOrder={sortedItems.length + 1}
          onClose={() => setDrawerState((p) => ({ ...p, isOpen: false }))}
        />
      </div>
    </AdminShell>
  );
}
