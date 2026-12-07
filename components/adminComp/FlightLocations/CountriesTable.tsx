import { FiCalendar, FiCompass, FiEdit2, FiGlobe, FiTrash2 } from "react-icons/fi";
import { CountryApiItem } from "@/models/flightLocation";

interface CountriesTableProps {
  items: CountryApiItem[];
  isLoading: boolean;
  onEdit: (item: CountryApiItem) => void;
  onDelete: (item: CountryApiItem) => void;
  onViewCities: (countryId: number) => void;
}

export default function CountriesTable({
  items,
  isLoading,
  onEdit,
  onDelete,
  onViewCities,
}: CountriesTableProps) {
  if (isLoading) {
    return (
      <div className="bg-white rounded-[24px] p-8 shadow-[0px_4px_24px_0px_rgba(0,0,0,0.04)] border border-[#101C49]/10">
        <div className="animate-pulse space-y-4">
          <div className="h-10 bg-gray-100 rounded-xl w-full" />
          <div className="h-14 bg-gray-50 rounded-xl w-full" />
          <div className="h-14 bg-gray-50 rounded-xl w-full" />
          <div className="h-14 bg-gray-50 rounded-xl w-full" />
        </div>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="bg-white rounded-[24px] p-12 shadow-[0px_4px_24px_0px_rgba(0,0,0,0.04)] border border-[#101C49]/10 text-center">
        <div className="w-14 h-14 rounded-2xl bg-[#101C49]/5 text-[#101C49] flex items-center justify-center mx-auto mb-3">
          <FiGlobe className="w-6 h-6 text-[#101C49]" />
        </div>
        <h3 className="font-heading text-2xl font-bold text-[#101C49]">
          No Countries Found
        </h3>
        <p className="font-sans text-xs sm:text-sm text-[#888888] max-w-sm mx-auto mt-1">
          No flight transfer countries match your criteria. Click &quot;Add Country&quot; to create one.
        </p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-[24px] shadow-[0px_4px_24px_0px_rgba(0,0,0,0.04)] border border-[#101C49]/10 overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-[#101C49]/10 bg-[#FAF7F2]/60 text-[11px] font-bold uppercase tracking-wider text-[#101C49]/60 font-sans">
              <th className="py-4 px-5 sm:px-6">ID</th>
              <th className="py-4 px-5 sm:px-6">Country Name</th>
              <th className="py-4 px-5 sm:px-6">Created Date</th>
              <th className="py-4 px-5 sm:px-6 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#101C49]/6 text-xs sm:text-sm font-sans">
            {items.map((item) => (
              <tr
                key={item.id}
                className="hover:bg-[#FAF7F2]/40 transition-colors"
              >
                {/* ID */}
                <td className="py-4 px-5 sm:px-6 font-mono text-xs font-bold text-[#888888]">
                  #{item.id}
                </td>

                {/* Country Name */}
                <td className="py-4 px-5 sm:px-6">
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-lg bg-[#101C49]/5 text-[#101C49] flex items-center justify-center shrink-0">
                      <FiGlobe className="w-4 h-4 text-[#101C49]" />
                    </div>
                    <span className="font-bold text-[#101C49] text-sm">
                      {item.name}
                    </span>
                  </div>
                </td>

                {/* Created Date */}
                <td className="py-4 px-5 sm:px-6 text-xs text-[#888888]">
                  <div className="flex items-center gap-1.5">
                    <FiCalendar className="w-3.5 h-3.5 text-[#101C49]/40" />
                    <span>
                      {item.createdAt
                        ? new Date(item.createdAt).toLocaleDateString()
                        : "N/A"}
                    </span>
                  </div>
                </td>

                {/* Actions */}
                <td className="py-4 px-5 sm:px-6 text-right">
                  <div className="flex items-center justify-end gap-1.5">
                    <button
                      type="button"
                      onClick={() => onViewCities(item.id)}
                      title="View cities belonging to this country"
                      className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold text-[#101C49] bg-[#FAF7F2] hover:bg-[#101C49] hover:text-white transition cursor-pointer border border-[#101C49]/10"
                    >
                      <FiCompass className="w-3 h-3 text-[#FDE61A]" />
                      <span>Cities</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => onEdit(item)}
                      aria-label={`Edit ${item.name}`}
                      className="p-2 rounded-xl text-[#101C49]/70 hover:text-[#101C49] hover:bg-[#FAF7F2] cursor-pointer transition"
                    >
                      <FiEdit2 className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => onDelete(item)}
                      aria-label={`Delete ${item.name}`}
                      className="p-2 rounded-xl text-gray-400 hover:text-red-600 hover:bg-red-50 cursor-pointer transition"
                    >
                      <FiTrash2 className="w-4 h-4" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
