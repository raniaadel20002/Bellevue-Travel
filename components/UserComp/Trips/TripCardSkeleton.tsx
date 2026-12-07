export default function TripCardSkeleton() {
  return (
    <div className="bg-white rounded-[20px] border-[0.5px] border-[#888888] overflow-hidden flex flex-col justify-between shadow-[0px_12px_32px_0px_#0E4A681A] animate-pulse font-sans">
      <div>
        {/* Image Placeholder */}
        <div className="w-full h-[200px] bg-slate-200" />

        {/* Content Placeholder */}
        <div className="p-4 sm:p-5 space-y-3">
          {/* Subtitle / Trip Type */}
          <div className="h-3 w-20 bg-slate-200 rounded-sm" />

          {/* Title */}
          <div className="h-5 w-3/4 bg-slate-200 rounded-sm" />

          {/* Location */}
          <div className="h-3.5 w-28 bg-slate-200 rounded-sm" />

          {/* Rating & Price Row */}
          <div className="flex items-center justify-between pt-2.5 border-t border-gray-100">
            <div className="h-4 w-24 bg-slate-200 rounded-sm" />
            <div className="h-4 w-20 bg-slate-200 rounded-sm" />
          </div>
        </div>
      </div>

      {/* Buttons Placeholder: Side-by-side matching TripCard */}
      <div className="px-4 sm:px-5 pb-4 sm:pb-5 grid grid-cols-2 gap-2">
        <div className="h-10 sm:h-11 bg-slate-200 rounded-full" />
        <div className="h-10 sm:h-11 bg-slate-200 rounded-full" />
      </div>
    </div>
  );
}
