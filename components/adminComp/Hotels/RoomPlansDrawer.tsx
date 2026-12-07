"use client";

import { useState } from "react";
import { FiEdit2, FiLayers, FiLoader, FiPlus, FiTrash2, FiX } from "react-icons/fi";
import { toast } from "sonner";
import { RoomPlanApiItem } from "@/models/hotel";
import {
  useCreateRoomPlanMutation,
  useDeleteRoomPlanMutation,
  useRoomPlansQuery,
  useUpdateRoomPlanMutation,
} from "@/features/hotels/useRoomPlans";
import { useModalDismiss } from "@/shared/utils/useModalDismiss";

interface RoomPlansDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function RoomPlansDrawer({ isOpen, onClose }: RoomPlansDrawerProps) {
  const { data: roomPlans = [], isLoading } = useRoomPlansQuery("en", isOpen);
  const createMutation = useCreateRoomPlanMutation();
  const updateMutation = useUpdateRoomPlanMutation();
  const deleteMutation = useDeleteRoomPlanMutation();

  const [editingId, setEditingId] = useState<number | null>(null);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [maxAdultPerson, setMaxAdultPerson] = useState(1);

  const isBusy =
    createMutation.isPending || updateMutation.isPending || deleteMutation.isPending;

  useModalDismiss({ isOpen, onClose, disabled: isBusy });

  if (!isOpen) return null;

  const resetForm = () => {
    setEditingId(null);
    setName("");
    setDescription("");
    setMaxAdultPerson(1);
  };

  const handleEdit = (plan: RoomPlanApiItem) => {
    setEditingId(plan.id);
    setName(plan.name);
    setDescription(plan.description || "");
    setMaxAdultPerson(Math.max(1, plan.maxAdultPerson || 1));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      toast.error("Room plan name is required");
      return;
    }
    if (!Number.isFinite(maxAdultPerson) || maxAdultPerson < 1) {
      toast.error("Max adult person must be at least 1");
      return;
    }

    if (editingId) {
      await updateMutation.mutateAsync({
        id: editingId,
        name: name.trim(),
        description: description.trim(),
        maxAdultPerson,
      });
    } else {
      await createMutation.mutateAsync({
        name: name.trim(),
        description: description.trim(),
        maxAdultPerson,
      });
    }
    resetForm();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-50 flex justify-end bg-[#101C49]/40 backdrop-blur-xs"
    >
      <div className="relative w-full max-w-xl bg-white h-full shadow-2xl flex flex-col overflow-hidden">
        <div className="p-5 border-b border-gray-100 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#101C49]/10 flex items-center justify-center text-[#101C49]">
              <FiLayers className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base font-bold text-[#101C49]">Room Plans</h2>
              <p className="text-xs text-[#888888]">
                Manage room types and max adult occupancy limits
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            disabled={isBusy}
            className="p-2 rounded-xl text-gray-400 hover:text-[#101C49] hover:bg-gray-100 cursor-pointer"
          >
            <FiX className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-5 space-y-5">
          <form
            onSubmit={handleSubmit}
            className="p-4 rounded-2xl bg-[#FAF7F2] border border-[#101C49]/10 space-y-3"
          >
            <div className="flex items-center justify-between">
              <h3 className="text-xs font-bold text-[#101C49]">
                {editingId ? "Edit Room Plan" : "Add New Room Plan"}
              </h3>
              {editingId && (
                <button
                  type="button"
                  onClick={resetForm}
                  className="text-[11px] font-semibold text-gray-500 hover:text-[#101C49] cursor-pointer"
                >
                  Cancel Edit
                </button>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="sm:col-span-2">
                <label className="text-[11px] font-bold text-[#101C49] block mb-1">
                  Name *
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Double Room"
                  className="w-full px-3 py-2 text-xs rounded-xl border border-gray-200 bg-white focus:outline-hidden focus:border-[#101C49]"
                />
              </div>
              <div>
                <label className="text-[11px] font-bold text-[#101C49] block mb-1">
                  Max Adults *
                </label>
                <input
                  type="number"
                  min={1}
                  required
                  value={maxAdultPerson}
                  onChange={(e) =>
                    setMaxAdultPerson(Math.max(1, parseInt(e.target.value, 10) || 1))
                  }
                  className="w-full px-3 py-2 text-xs rounded-xl border border-gray-200 bg-white focus:outline-hidden focus:border-[#101C49]"
                />
              </div>
            </div>

            <div>
              <label className="text-[11px] font-bold text-[#101C49] block mb-1">
                Description
              </label>
              <textarea
                rows={2}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Room description..."
                className="w-full px-3 py-2 text-xs rounded-xl border border-gray-200 bg-white focus:outline-hidden focus:border-[#101C49] resize-none"
              />
            </div>

            <button
              type="submit"
              disabled={isBusy}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#101C49] text-white text-xs font-bold hover:bg-[#101C49]/90 disabled:opacity-50 cursor-pointer"
            >
              {isBusy ? (
                <FiLoader className="w-3.5 h-3.5 animate-spin" />
              ) : (
                <FiPlus className="w-3.5 h-3.5 text-[#FDE61A]" />
              )}
              <span>{editingId ? "Update Room Plan" : "Create Room Plan"}</span>
            </button>
          </form>

          <div className="space-y-2.5">
            {isLoading ? (
              <p className="text-xs text-gray-400 text-center py-6">
                Loading room plans...
              </p>
            ) : roomPlans.length === 0 ? (
              <p className="text-xs text-gray-400 text-center py-6">
                No room plans found.
              </p>
            ) : (
              roomPlans.map((plan) => (
                <div
                  key={plan.id}
                  className="p-3.5 rounded-xl border border-gray-200 bg-white flex items-start justify-between gap-3"
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold text-[#101C49]">
                        {plan.name}
                      </span>
                      <span className="px-2 py-0.5 rounded-md bg-[#EAF0FC] text-[#101C49] text-[10px] font-bold">
                        Max {plan.maxAdultPerson} adults
                      </span>
                    </div>
                    {plan.description && (
                      <p className="text-[11px] text-gray-500 mt-1">
                        {plan.description}
                      </p>
                    )}
                  </div>
                  <div className="flex items-center gap-1 shrink-0">
                    <button
                      type="button"
                      onClick={() => handleEdit(plan)}
                      className="p-1.5 rounded-lg text-gray-500 hover:text-[#101C49] hover:bg-gray-100 cursor-pointer"
                      aria-label={`Edit ${plan.name}`}
                    >
                      <FiEdit2 className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => deleteMutation.mutate(plan.id)}
                      disabled={isBusy}
                      className="p-1.5 rounded-lg text-gray-500 hover:text-red-600 hover:bg-red-50 cursor-pointer"
                      aria-label={`Delete ${plan.name}`}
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
