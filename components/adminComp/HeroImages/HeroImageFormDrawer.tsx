"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { FiCheck, FiImage, FiLoader, FiUploadCloud } from "react-icons/fi";
import { toast } from "sonner";
import AdminDrawer from "@/components/adminComp/Common/AdminDrawer";
import LanguageFlag from "@/components/adminComp/Common/LanguageFlag";
import {
  HeroImageApiItem,
  HeroImageLocalizedText,
} from "@/models/heroImage";
import { TRIP_TYPE_LANGUAGES } from "@/models/tripType";
import {
  useCreateHeroImageMutation,
  useHeroImageMultiLangQuery,
  useUpdateHeroImageMutation,
} from "@/features/heroImages/useHeroImages";
import { resolveApiImageUrl } from "@/shared/utils/imageUrl";

interface HeroImageFormDrawerProps {
  isOpen: boolean;
  mode: "create" | "edit";
  item: HeroImageApiItem | null;
  nextOrder: number;
  onClose: () => void;
}

const emptyText = (): HeroImageLocalizedText => ({
  en: "",
  fr: "",
  ru: "",
  ro: "",
  it: "",
});

export default function HeroImageFormDrawer({
  isOpen,
  mode,
  item,
  nextOrder,
  onClose,
}: HeroImageFormDrawerProps) {
  const isEdit = mode === "edit";
  const [title, setTitle] = useState<HeroImageLocalizedText>(emptyText());
  const [description, setDescription] = useState<HeroImageLocalizedText>(emptyText());
  const [displayOrder, setDisplayOrder] = useState<number>(nextOrder);
  const [file, setFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string>("");

  const multiLangQuery = useHeroImageMultiLangQuery(
    isEdit && item ? item.id : undefined,
    isOpen && isEdit
  );
  const createMutation = useCreateHeroImageMutation();
  const updateMutation = useUpdateHeroImageMutation();
  const isSubmitting = createMutation.isPending || updateMutation.isPending;

  useEffect(() => {
    if (!isOpen) {
      setTitle(emptyText());
      setDescription(emptyText());
      setDisplayOrder(nextOrder);
      setFile(null);
      setPreviewUrl("");
      return;
    }

    if (isEdit && multiLangQuery.data) {
      setTitle(multiLangQuery.data.title);
      setDescription(multiLangQuery.data.description);
      setDisplayOrder(multiLangQuery.data.displayOrder);
      setFile(null);
      setPreviewUrl(resolveApiImageUrl(multiLangQuery.data.imageUrl) || "");
    } else if (isEdit && item) {
      setTitle({ en: item.title || "", fr: "", ru: "", ro: "", it: "" });
      setDescription({ en: item.description || "", fr: "", ru: "", ro: "", it: "" });
      setDisplayOrder(item.displayOrder ?? 1);
      setFile(null);
      setPreviewUrl(resolveApiImageUrl(item.imageUrl) || "");
    } else if (!isEdit) {
      setTitle(emptyText());
      setDescription(emptyText());
      setDisplayOrder(nextOrder);
      setFile(null);
      setPreviewUrl("");
    }
  }, [isOpen, isEdit, item, multiLangQuery.data, nextOrder]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selected = e.target.files?.[0] || null;
    setFile(selected);
    if (selected) {
      setPreviewUrl(URL.createObjectURL(selected));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isEdit && !file) {
      toast.error("Please select an image file to upload.");
      return;
    }
    if (!title.en.trim()) {
      toast.error("English title is required.");
      return;
    }

    if (isEdit && item) {
      await updateMutation.mutateAsync({
        id: item.id,
        image: file,
        title,
        description,
        displayOrder: Number(displayOrder) || 0,
      });
    } else if (file) {
      await createMutation.mutateAsync({
        image: file,
        title,
        description,
        displayOrder: Number(displayOrder) || 0,
      });
    }
    onClose();
  };

  const isLoadingDetails = isEdit && multiLangQuery.isLoading;

  return (
    <AdminDrawer
      isOpen={isOpen}
      onClose={onClose}
      disableClose={isSubmitting}
      eyebrow={isEdit ? "Edit Hero Slide" : "New Hero Slide"}
      title={isEdit ? "Update Hero Image" : "Add Hero Image"}
      subtitle="Upload hero imagery with localized titles, descriptions, and display order."
      widthClassName="max-w-2xl"
      footer={
        isLoadingDetails ? undefined : (
          <div className="flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              disabled={isSubmitting}
              className="px-5 py-2.5 rounded-xl border border-gray-200 bg-white text-xs font-bold uppercase tracking-wider text-[#101C49] hover:bg-[#FAF7F2] transition cursor-pointer disabled:opacity-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              form="hero-image-form"
              disabled={isSubmitting}
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-[#101C49] hover:bg-[#1A3399] text-white text-xs font-bold uppercase tracking-wider transition cursor-pointer disabled:opacity-50"
            >
              {isSubmitting ? (
                <FiLoader className="w-4 h-4 animate-spin text-[#FDE61A]" />
              ) : (
                <FiCheck className="w-4 h-4 text-[#FDE61A]" />
              )}
              <span>{isEdit ? "Save Changes" : "Create Hero Image"}</span>
            </button>
          </div>
        )
      }
    >
      {isLoadingDetails ? (
        <div className="py-20 flex flex-col items-center justify-center gap-3 text-sm text-[#101C49]">
          <FiLoader className="w-6 h-6 animate-spin text-[#FDE61A]" />
          <span>Loading hero image translations...</span>
        </div>
      ) : (
        <form id="hero-image-form" onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 items-start">
            <div className="sm:col-span-2 space-y-2">
              <label className="block text-xs font-bold uppercase tracking-wider text-[#101C49]">
                Hero Image {isEdit ? "(Optional Replacement)" : "*"}
              </label>
              <label className="flex items-center justify-between gap-3 p-3.5 rounded-xl border border-dashed border-[#101C49]/25 bg-[#FAF7F2]/60 cursor-pointer hover:border-[#101C49]">
                <span className="text-xs text-gray-600 truncate">
                  {file ? file.name : isEdit ? "Choose new image..." : "Select image file..."}
                </span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#101C49] text-white text-xs font-bold shrink-0">
                  <FiUploadCloud className="w-3.5 h-3.5 text-[#FDE61A]" />
                  <span>Browse</span>
                </span>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleFileChange}
                  className="hidden"
                />
              </label>
              {previewUrl && (
                <div className="relative w-full h-36 rounded-xl overflow-hidden border border-gray-200 bg-gray-50">
                  <Image
                    src={previewUrl}
                    alt="Hero preview"
                    fill
                    className="object-cover"
                    unoptimized
                  />
                </div>
              )}
              {!previewUrl && (
                <div className="w-full h-28 rounded-xl border border-gray-200 bg-gray-50 flex items-center justify-center text-gray-400 text-xs gap-2">
                  <FiImage className="w-4 h-4" />
                  <span>No image selected</span>
                </div>
              )}
            </div>

            <div className="space-y-2">
              <label className="block text-xs font-bold uppercase tracking-wider text-[#101C49]">
                Display Order *
              </label>
              <input
                type="number"
                min={0}
                required
                value={displayOrder}
                onChange={(e) => setDisplayOrder(parseInt(e.target.value, 10) || 0)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 bg-white text-xs sm:text-sm font-bold text-[#101C49] focus:outline-none focus:border-[#101C49]"
              />
            </div>
          </div>

          <div className="space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#101C49]">
              Localized Title & Description (5 Languages)
            </h3>
            {TRIP_TYPE_LANGUAGES.map((lang) => {
              const key = lang.code.toLowerCase() as keyof HeroImageLocalizedText;
              const isEn = lang.code === "EN";
              return (
                <div
                  key={lang.code}
                  className="p-3.5 rounded-xl border border-gray-200 bg-[#FAF7F2]/40 space-y-2.5"
                >
                  <div className="flex items-center gap-1.5 text-xs font-bold text-[#101C49]">
                    <LanguageFlag code={lang.code} size="xs" />
                    <span>
                      {lang.label} ({lang.code}) {isEn && <span className="text-red-500">*</span>}
                    </span>
                  </div>
                  <input
                    type="text"
                    required={isEn}
                    value={title[key] || ""}
                    onChange={(e) => setTitle((p) => ({ ...p, [key]: e.target.value }))}
                    placeholder={`Title (${lang.code})`}
                    className="w-full px-3 py-2 text-xs rounded-lg border border-gray-200 bg-white focus:outline-none focus:border-[#101C49]"
                  />
                  <textarea
                    rows={2}
                    value={description[key] || ""}
                    onChange={(e) =>
                      setDescription((p) => ({ ...p, [key]: e.target.value }))
                    }
                    placeholder={`Description (${lang.code})`}
                    className="w-full px-3 py-2 text-xs rounded-lg border border-gray-200 bg-white focus:outline-none focus:border-[#101C49] resize-none"
                  />
                </div>
              );
            })}
          </div>
        </form>
      )}
    </AdminDrawer>
  );
}
