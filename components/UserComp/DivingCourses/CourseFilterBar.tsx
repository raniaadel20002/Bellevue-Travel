"use client";

import { DivingCourseCategory } from "@/models/divingCourse";
import { useLocale } from "@/shared/providers/LocaleProvider";

interface CourseFilterBarProps {
  activeCategory: DivingCourseCategory;
  onSelectCategory: (category: DivingCourseCategory) => void;
}

interface FilterTabDef {
  key: DivingCourseCategory;
  labelEn: string;
  tabKey: "all" | "firstTime" | "core" | "advanced" | "specialty";
}

const TABS: FilterTabDef[] = [
  { key: "all", labelEn: "All Courses", tabKey: "all" },
  { key: "first-time", labelEn: "First-Time & Beginner", tabKey: "firstTime" },
  { key: "core", labelEn: "Core Certifications", tabKey: "core" },
  { key: "advanced", labelEn: "Advanced & Rescue", tabKey: "advanced" },
  { key: "specialty", labelEn: "Specialty & Pro", tabKey: "specialty" },
];

export default function CourseFilterBar({
  activeCategory,
  onSelectCategory,
}: CourseFilterBarProps) {
  const { dictionary } = useLocale();
  const tabsDict = (dictionary.divingCourses as unknown as {
    tabs?: Record<string, string>;
  })?.tabs;

  return (
    <div className="w-full flex justify-start pb-4 sm:pb-8">
      <div className="max-w-full overflow-x-auto py-1">
        <div className="inline-flex items-start justify-start gap-1.5 sm:gap-2 p-1.5 bg-white rounded-[16px] shadow-[0px_4px_16px_rgba(16,28,73,0.06)] border border-[#101C49]/[0.12] whitespace-nowrap">
          {TABS.map((tab) => {
            const isActive = activeCategory === tab.key;
            const label = tabsDict?.[tab.tabKey] || tab.labelEn;
            return (
              <button
                key={tab.key}
                type="button"
                onClick={() => onSelectCategory(tab.key)}
                className={`rounded-full px-5 sm:px-6 py-2.5 sm:py-3 text-xs sm:text-sm transition-all duration-200 cursor-pointer flex-shrink-0 ${
                  isActive
                    ? "bg-[#1A3399] text-white shadow-sm font-semibold"
                    : "text-[#013E51] hover:bg-slate-100 font-medium"
                }`}
              >
                {label}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
