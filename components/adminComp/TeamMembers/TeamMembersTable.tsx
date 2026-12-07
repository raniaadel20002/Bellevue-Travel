"use client";

import Image from "next/image";
import { FiEdit2, FiEye, FiTrash2, FiUser, FiUsers } from "react-icons/fi";
import { TeamMemberApiItem } from "@/models/teamMember";
import { resolveApiImageUrl } from "@/shared/utils/imageUrl";

interface TeamMembersTableProps {
  items: TeamMemberApiItem[];
  isLoading: boolean;
  onView: (item: TeamMemberApiItem) => void;
  onEdit: (item: TeamMemberApiItem) => void;
  onDelete: (item: TeamMemberApiItem) => void;
}

export default function TeamMembersTable({
  items,
  isLoading,
  onView,
  onEdit,
  onDelete,
}: TeamMembersTableProps) {
  if (isLoading) {
    return (
      <div className="w-full bg-white rounded-[24px] p-8 border border-[#101C49]/10 shadow-[0px_4px_24px_0px_rgba(0,0,0,0.04)]">
        <div className="animate-pulse space-y-4">
          <div className="h-10 bg-gray-100 rounded-xl w-full" />
          <div className="h-16 bg-gray-50 rounded-xl w-full" />
          <div className="h-16 bg-gray-50 rounded-xl w-full" />
          <div className="h-16 bg-gray-50 rounded-xl w-full" />
        </div>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="w-full bg-white rounded-[24px] sm:rounded-[28px] p-10 sm:p-14 border border-[#101C49]/10 shadow-[0px_4px_24px_0px_rgba(0,0,0,0.04)] text-center flex flex-col items-center justify-center">
        <div className="w-14 h-14 rounded-2xl bg-[#101C49]/5 text-[#101C49] flex items-center justify-center mb-3">
          <FiUsers className="w-7 h-7 text-[#101C49]" />
        </div>
        <h3 className="font-heading text-2xl font-bold text-[#101C49]">
          No Team Members Found
        </h3>
        <p className="font-sans text-xs sm:text-sm text-[#888888] max-w-md mt-1">
          No team members match your criteria. Add staff profiles to display your team.
        </p>
      </div>
    );
  }

  return (
    <div className="w-full bg-white rounded-[24px] sm:rounded-[28px] border border-[#101C49]/10 shadow-[0px_4px_24px_0px_rgba(0,0,0,0.04)] overflow-hidden">
      <div className="w-full overflow-x-auto">
        <table className="w-full min-w-[700px] text-left border-collapse table-auto">
          <thead>
            <tr className="border-b border-gray-100 bg-[#FAF7F2]/70 text-[11px] font-bold uppercase tracking-[0.14em] text-[#888888]">
              <th className="py-4 px-6 w-20">Portrait</th>
              <th className="py-4 px-6">Name</th>
              <th className="py-4 px-6">Position / Role</th>
              <th className="py-4 px-6">ID</th>
              <th className="py-4 px-6 text-right w-36">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100 text-xs sm:text-sm font-sans">
            {items.map((item) => {
              const fullImageUrl = resolveApiImageUrl(item.imageUrl);

              return (
                <tr
                  key={item.id}
                  className="hover:bg-[#FAF7F2]/40 transition-colors group"
                >
                  <td className="py-4 px-6">
                    <div className="relative w-12 h-12 rounded-xl overflow-hidden bg-gray-100 border border-[#101C49]/10 shrink-0">
                      {fullImageUrl ? (
                        <Image
                          src={fullImageUrl}
                          alt={item.name}
                          fill
                          sizes="48px"
                          className="object-cover object-top"
                          unoptimized
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-gray-400">
                          <FiUser className="w-5 h-5" />
                        </div>
                      )}
                    </div>
                  </td>
                  <td className="py-4 px-6 font-semibold text-[#101C49] text-sm sm:text-base">
                    {item.name || "(Unnamed)"}
                  </td>
                  <td className="py-4 px-6">
                    <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold text-[#101C49] bg-[#FAF7F2] border border-[#101C49]/10">
                      {item.jobTitle || "Staff"}
                    </span>
                  </td>
                  <td className="py-4 px-6 font-mono text-xs text-gray-400">
                    {item.id ? `${item.id.slice(0, 8)}...` : "-"}
                  </td>
                  <td className="py-4 px-6 text-right">
                    <div className="flex items-center justify-end gap-1.5">
                      <button
                        type="button"
                        onClick={() => onView(item)}
                        title="View Details"
                        className="p-2 rounded-xl text-[#101C49] hover:bg-[#FAF7F2] hover:text-[#101C49] transition cursor-pointer"
                      >
                        <FiEye className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => onEdit(item)}
                        title="Edit Member"
                        className="p-2 rounded-xl text-[#101C49] hover:bg-[#FAF7F2] hover:text-[#FDE61A] transition cursor-pointer"
                      >
                        <FiEdit2 className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => onDelete(item)}
                        title="Delete Member"
                        className="p-2 rounded-xl text-red-600 hover:bg-red-50 transition cursor-pointer"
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
