"use client";

import { useEffect, useState } from "react";
import { FiEdit2, FiLoader, FiPlus, FiTag, FiTrash2, FiX } from "react-icons/fi";
import { toast } from "sonner";
import {
  DivingCourseTypeApiItem,
  DivingCourseTypeLocalizedName,
  emptyDivingCourseTypeLocalizedName,
} from "@/models/divingCourseType";
import { TRIP_TYPE_LANGUAGES } from "@/models/tripType";
import {
  useCreateDivingCourseTypeMutation,
  useDeleteDivingCourseTypeMutation,
  useDivingCourseTypeMultiLangQuery,
  useDivingCourseTypesQuery,
  useUpdateDivingCourseTypeMutation,
} from "@/features/divingCourses/useDivingCourseTypes";
import { useModalDismiss } from "@/shared/utils/useModalDismiss";

interface DivingCourseTypesDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function DivingCourseTypesDrawer({
  isOpen,
  onClose,
}: DivingCourseTypesDrawerProps) {
  const [editing, setEditing] = useState<DivingCourseTypeApiItem | null>(null);
  const [name, setName] = useState<DivingCourseTypeLocalizedName>(
    emptyDivingCourseTypeLocalizedName
  );

  const listQuery = useDivingCourseTypesQuery({
    pageNumber: 1,
    pageSize: 100,
    language: "en",
  });
  const multiLangQuery = useDivingCourseTypeMultiLangQuery(
    editing?.id,
    isOpen && Boolean(editing?.id)
  );
  const createMutation = useCreateDivingCourseTypeMutation();
  const updateMutation = useUpdateDivingCourseTypeMutation();
  const deleteMutation = useDeleteDivingCourseTypeMutation();

  const pending =
    createMutation.isPending ||
    updateMutation.isPending ||
    deleteMutation.isPending;

  useModalDismiss({ isOpen, onClose, disabled: pending });

  useEffect(() => {
    if (multiLangQuery.data && editing) {
      setName(multiLangQuery.data.name);
    }
  }, [multiLangQuery.data, editing]);

  if (!isOpen) return null;

  const resetForm = () => {
    setEditing(null);
    setName(emptyDivingCourseTypeLocalizedName());
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const enVal = name.en.trim();
    if (!enVal) {
      toast.error("English diving type name is required.");
      return;
    }

    const payloadName: DivingCourseTypeLocalizedName = {
      en: enVal,
      de: name.de.trim() || enVal,
      fr: name.fr.trim() || enVal,
      nl: name.nl.trim() || enVal,
    };

    if (editing) {
      await updateMutation.mutateAsync({ id: editing.id, name: payloadName });
    } else {
      await createMutation.mutateAsync({ name: payloadName });
    }
    resetForm();
  };

  const handleDelete = async (item: DivingCourseTypeApiItem) => {
    await deleteMutation.mutateAsync(item.id);
    if (editing?.id === item.id) {
      resetForm();
    }
  };

  const types = listQuery.data?.data || [];

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-50 flex justify-end bg-[#101C49]/40 backdrop-blur-xs"
    >
      <div className="w-full max-w-2xl bg-white h-full shadow-2xl flex flex-col overflow-hidden">
        <div className="p-5 border-b border-gray-100 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-[#101C49]/10 flex items-center justify-center text-[#101C49]">
              <FiTag className="w-4 h-4" />
            </div>
            <div>
              <h2 className="text-base font-bold text-[#101C49]">
                Diving Course Types
              </h2>
              <p className="text-xs text-gray-500">
                Manage dynamic diving course filter categories across all languages
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="p-2 rounded-xl text-gray-400 hover:text-[#101C49] hover:bg-gray-100 cursor-pointer"
          >
            <FiX className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-5 space-y-6">
          <form
            onSubmit={handleSubmit}
            className="space-y-4 rounded-2xl border border-[#101C49]/10 bg-[#FAF7F2]/60 p-4"
          >
            <div className="flex items-center justify-between">
              <h3 className="text-xs font-bold uppercase tracking-wider text-[#101C49]">
                {editing ? "Edit Diving Type" : "Add Diving Type"}
              </h3>
              {editing && (
                <button
                  type="button"
                  onClick={resetForm}
                  className="text-xs text-gray-500 hover:text-[#101C49] cursor-pointer"
                >
                  Cancel edit
                </button>
              )}
            </div>

            {editing && multiLangQuery.isFetching ? (
              <div className="py-4 flex items-center justify-center text-gray-400">
                <FiLoader className="w-4 h-4 animate-spin" />
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {TRIP_TYPE_LANGUAGES.map(({ code, label }) => {
                  const k = code.toLowerCase() as keyof DivingCourseTypeLocalizedName;
                  return (
                    <div key={code}>
                      <label className="text-[11px] font-bold text-[#101C49] block mb-1">
                        {label}
                        {k === "en" && <span className="text-red-500"> *</span>}
                      </label>
                      <input
                        value={name[k]}
                        onChange={(e) =>
                          setName((prev) => ({ ...prev, [k]: e.target.value }))
                        }
                        placeholder={`Type name (${code})`}
                        required={k === "en"}
                        className="w-full px-3 py-2 text-xs rounded-xl border border-gray-200 bg-white focus:outline-hidden focus:border-[#101C49]"
                      />
                    </div>
                  );
                })}
              </div>
            )}

            <button
              type="submit"
              disabled={pending}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#101C49] text-white text-xs font-bold hover:bg-[#101C49]/90 disabled:opacity-50 cursor-pointer"
            >
              {pending ? (
                <FiLoader className="w-3.5 h-3.5 animate-spin" />
              ) : (
                <FiPlus className="w-3.5 h-3.5 text-[#FDE61A]" />
              )}
              <span>{editing ? "Update Type" : "Create Type"}</span>
            </button>
          </form>

          <div className="space-y-2.5">
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#101C49]">
              Existing Types ({types.length})
            </h3>
            {listQuery.isLoading ? (
              <div className="py-8 text-center text-xs text-gray-400">
                Loading diving types...
              </div>
            ) : types.length === 0 ? (
              <div className="py-8 text-center text-xs text-gray-400">
                No diving course types yet.
              </div>
            ) : (
              types.map((item) => (
                <div
                  key={item.id}
                  className="p-3.5 rounded-xl border border-gray-200 bg-white flex items-center justify-between gap-3"
                >
                  <div className="min-w-0">
                    <p className="text-xs font-bold text-[#101C49] truncate">
                      {item.name}
                    </p>
                    <p className="text-[11px] text-gray-400 truncate mt-0.5">
                      ID: {item.id}
                    </p>
                  </div>
                  <div className="flex items-center gap-1 shrink-0">
                    <button
                      type="button"
                      onClick={() => setEditing(item)}
                      className="p-1.5 rounded-lg text-gray-500 hover:text-[#101C49] hover:bg-gray-100 cursor-pointer"
                      aria-label={`Edit ${item.name}`}
                    >
                      <FiEdit2 className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDelete(item)}
                      disabled={pending}
                      className="p-1.5 rounded-lg text-red-500 hover:bg-red-50 disabled:opacity-50 cursor-pointer"
                      aria-label={`Delete ${item.name}`}
                    >
                      <FiTrash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
