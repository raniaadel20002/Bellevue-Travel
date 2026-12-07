"use client";

import { useState, useRef, useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import { FiMenu } from "react-icons/fi";
import { useAuthStore, isJwtExpired } from "@/features/auth/useAuthStore";
import AdminSidebar from "./AdminSidebar";
import { useAdminSidebarContext } from "./AdminDashboardLayout";

interface AdminShellProps {
  children: React.ReactNode;
  eyebrow?: string;
  title: string;
  subtitle?: string;
  action?: React.ReactNode;
}

export default function AdminShell({
  children,
  eyebrow,
  title,
  subtitle,
  action,
}: AdminShellProps) {
  const router = useRouter();
  const pathname = usePathname();
  const { accessToken, hasHydrated, clearAuth } = useAuthStore();
  const {
    isPersistent,
    sidebarOpen: persistentSidebarOpen,
    setSidebarOpen: persistentSetSidebarOpen,
  } = useAdminSidebarContext();
  const [localSidebarOpen, setLocalSidebarOpen] = useState(false);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const sidebarOpen = isPersistent ? persistentSidebarOpen : localSidebarOpen;
  const setSidebarOpen = isPersistent ? persistentSetSidebarOpen : setLocalSidebarOpen;

  useEffect(() => {
    if (!isPersistent && hasHydrated) {
      const isExpired = !accessToken || isJwtExpired(accessToken);
      if (isExpired && pathname.startsWith("/admin") && pathname !== "/admin/login") {
        clearAuth();
        router.replace("/admin/login");
      }
    }
  }, [isPersistent, hasHydrated, accessToken, pathname, router, clearAuth]);

  useEffect(() => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollTop = 0;
    }
  }, [pathname]);

  const workspaceContent = (
    <>
      {/* Mobile Top Bar */}
      <header className="lg:hidden h-16 shrink-0 bg-white border-b border-[#101C49]/10 px-4 flex items-center justify-between">
        <button
          type="button"
          onClick={() => setSidebarOpen(true)}
          aria-label="Open navigation menu"
          className="p-2 rounded-xl text-[#101C49] hover:bg-gray-100 cursor-pointer"
        >
          <FiMenu className="w-5 h-5" />
        </button>
        <span className="font-heading text-lg font-bold text-[#101C49] uppercase tracking-wider">
          Bellevue Travel Admin
        </span>
        <div className="w-9" />
      </header>

      {/* Main Page Workspace Scroll Container */}
      <div
        ref={scrollContainerRef}
        className="flex-1 min-h-0 overflow-y-auto overscroll-contain"
      >
        <main className="p-5 sm:p-8 lg:p-10 w-full space-y-6 sm:space-y-8 min-h-full">
          {/* Header Area */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-2">
            <div>
              {eyebrow && (
                <span className="font-sans text-xs font-bold uppercase tracking-[0.22em] text-[#1A3399] block mb-1.5">
                  {eyebrow}
                </span>
              )}
              <h1 className="font-heading text-3xl sm:text-4xl lg:text-[42px] font-bold text-[#101C49] leading-tight">
                {title}
              </h1>
              {subtitle && (
                <p className="font-sans text-xs sm:text-sm text-[#5B6580] mt-1 max-w-2xl">
                  {subtitle}
                </p>
              )}
            </div>

            {action && <div className="shrink-0">{action}</div>}
          </div>

          {/* Children Content */}
          {children}
        </main>
      </div>
    </>
  );

  if (isPersistent) {
    return workspaceContent;
  }

  return (
    <div className="h-screen h-dvh bg-[#F7F8FC] font-sans flex overflow-hidden">
      <AdminSidebar
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />
      <div className="flex-1 flex flex-col min-w-0 h-full overflow-hidden">
        {workspaceContent}
      </div>
    </div>
  );
}
