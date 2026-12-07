"use client";

import { DivingCourseTypeApiItem } from "@/models/divingCourseType";
import { useLocale } from "@/shared/providers/LocaleProvider";

interface CourseFilterBarProps {
  types: DivingCourseTypeApiItem[];
  activeTypeId: string | null;
  onSelectType: (typeId: string | null) => void;
  isLoading?: boolean;
}

export default function CourseFilterBar({
  types,
  activeTypeId,
  onSelectType,
  isLoading = false,
}: CourseFilterBarProps) {
  const { dictionary } = useLocale();
  const tabsDict = (dictionary.divingCourses as unknown as {
    tabs?: Record<string, string>;
  })?.tabs;
  const allLabel = tabsDict?.all || "All Courses";

  return (
    <div className="w-full flex justify-start pb-4 sm:pb-8">
      <div className="max-w-full overflow-x-auto py-1">
        <div className="inline-flex items-start justify-start gap-1.5 sm:gap-2 p-1.5 bg-white rounded-[16px] shadow-[0px_4px_16px_rgba(16,28,73,0.06)] border border-[#101C49]/[0.12] whitespace-nowrap">
          <button
            type="button"
            onClick={() => onSelectType(null)}
            className={`rounded-full px-5 sm:px-6 py-2.5 sm:py-3 text-xs sm:text-sm transition-all duration-200 cursor-pointer flex-shrink-0 ${
              activeTypeId === null
                ? "bg-[#1A3399] text-white shadow-sm font-semibold"
                : "text-[#013E51] hover:bg-slate-100 font-medium"
            }`}
          >
            {allLabel}
          </button>

          {isLoading ? (
            <>
              <span className="h-9 sm:h-10 w-28 rounded-full bg-slate-100 animate-pulse flex-shrink-0" />
              <span className="h-9 sm:h-10 w-32 rounded-full bg-slate-100 animate-pulse flex-shrink-0" />
            </>
          ) : (
            types.map((type) => {
              const isActive = activeTypeId === type.id;
              return (
                <button
                  key={type.id}
                  type="button"
                  onClick={() => onSelectType(type.id)}
                  className={`rounded-full px-5 sm:px-6 py-2.5 sm:py-3 text-xs sm:text-sm transition-all duration-200 cursor-pointer flex-shrink-0 ${
                    isActive
                      ? "bg-[#1A3399] text-white shadow-sm font-semibold"
                      : "text-[#013E51] hover:bg-slate-100 font-medium"
                  }`}
                >
                  {type.name}
                </button>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}
