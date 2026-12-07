"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import { FiLogOut, FiX, FiUser, FiKey } from "react-icons/fi";
import { useAuthStore, isSuperAdminSession } from "@/features/auth/useAuthStore";
import { useLogoutMutation } from "@/features/auth/useAuthMutations";
import { useModalDismiss } from "@/shared/utils/useModalDismiss";
import { getAdminNavGroups } from "./adminNavConfig";
import ChangePasswordModal from "./ChangePasswordModal";

const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

let cachedSidebarScrollTop = 0;
const SIDEBAR_SCROLL_STORAGE_KEY = "admin_sidebar_scroll_top";

interface AdminSidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function AdminSidebar({ isOpen, onClose }: AdminSidebarProps) {
  const pathname = usePathname();
  const router = useRouter();
  const { user, accessToken } = useAuthStore();
  const logoutMutation = useLogoutMutation();
  const [mounted, setMounted] = useState(false);
  const [isPasswordModalOpen, setIsPasswordModalOpen] = useState(false);
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  useIsomorphicLayoutEffect(() => {
    if (cachedSidebarScrollTop === 0 && typeof window !== "undefined") {
      try {
        const saved = sessionStorage.getItem(SIDEBAR_SCROLL_STORAGE_KEY);
        if (saved) {
          cachedSidebarScrollTop = Number(saved) || 0;
        }
      } catch {
        // ignore storage errors
      }
    }

    if (navRef.current && cachedSidebarScrollTop > 0) {
      navRef.current.scrollTop = cachedSidebarScrollTop;
      requestAnimationFrame(() => {
        if (navRef.current) {
          navRef.current.scrollTop = cachedSidebarScrollTop;
        }
      });
    }
  }, [pathname]);

  const handleScroll = (e: React.UIEvent<HTMLElement>) => {
    const top = e.currentTarget.scrollTop;
    cachedSidebarScrollTop = top;
    try {
      sessionStorage.setItem(SIDEBAR_SCROLL_STORAGE_KEY, String(top));
    } catch {
      // ignore storage errors
    }
  };

  const handleItemClick = () => {
    if (navRef.current) {
      cachedSidebarScrollTop = navRef.current.scrollTop;
      try {
        sessionStorage.setItem(
          SIDEBAR_SCROLL_STORAGE_KEY,
          String(cachedSidebarScrollTop)
        );
      } catch {
        // ignore storage errors
      }
    }
    onClose();
  };

  const handleSignOut = () => {
    logoutMutation.mutate(undefined, {
      onSettled: () => {
        router.push("/admin/login");
      },
    });
  };

  const isSuperAdmin = mounted ? isSuperAdminSession(user, accessToken) : false;

  const rawGroups = getAdminNavGroups(pathname);
  const navGroups = rawGroups
    .map((group) => {
      if (group.title === "System" && !isSuperAdmin) {
        return null;
      }
      return {
        ...group,
        items: group.items.filter((item) => {
          if (item.href === "/admin/admins" && !isSuperAdmin) {
            return false;
          }
          return true;
        }),
      };
    })
    .filter((g): g is NonNullable<typeof g> => Boolean(g && g.items.length > 0));

  useModalDismiss({ isOpen, onClose });

  return (
    <>
      {isOpen && (
        <div
          aria-hidden="true"
          className="fixed inset-0 z-40 bg-[#101C49]/40 backdrop-blur-xs lg:hidden transition-opacity"
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-50 w-72 h-screen h-dvh bg-white border-r border-[#DCE5F9] flex flex-col justify-between shrink-0 transition-transform duration-300 ease-in-out lg:static lg:h-full lg:translate-x-0 ${isOpen ? "translate-x-0" : "-translate-x-full"
          }`}
      >
        <div className="p-5 border-b border-[#DCE5F9] bg-white shrink-0">
          <div className="flex items-center justify-between">
            <Link href="/admin/dashboard" className="flex items-center gap-3 group">
              <Image
                src="/home/hero/logo.svg"
                alt=""
                width={32}
                height={28}
                className="shrink-0 mb-1"
              />
              <div className="flex flex-col leading-tight">
                <span className="font-heading text-xl font-bold tracking-[0.06em] text-[#101C49]">
                  Bellevue Travel
                </span>
                <span className="font-sans text-[9px] font-semibold tracking-[0.22em] text-[#1A3399] uppercase -mt-0.5">
                  Admin Portal
                </span>
              </div>
            </Link>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close menu"
              className="p-1.5 rounded-lg text-[#101C49] hover:bg-[#EAF0FC] lg:hidden cursor-pointer"
            >
              <FiX className="w-5 h-5" />
            </button>
          </div>

          <div className="mt-3.5 pt-3 border-t border-[#DCE5F9]/70 flex items-center justify-between">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#5B6580]">
                ADMIN PORTAL
              </p>
              <p className="text-xs font-bold text-[#101C49] mt-0.5">
                {mounted ? user?.role || "Admin" : "Admin"}
              </p>
            </div>
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
          </div>
        </div>

        <nav
          ref={navRef}
          onScroll={handleScroll}
          className="flex-1 min-h-0 overflow-y-auto overscroll-contain p-4 space-y-5"
        >
          {navGroups.map((group) => (
            <div key={group.title} className="space-y-1">
              <span className="px-3 text-[10px] font-bold uppercase tracking-[0.18em] text-[#5B6580]">
                {group.title}
              </span>
              <div className="space-y-0.5 pt-0.5">
                {group.items.map((item) => {
                  const Icon = item.icon;
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      scroll={false}
                      onClick={handleItemClick}
                      className={`flex items-center gap-3 px-3 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-200 ${item.active
                        ? "bg-[#1A3399] text-white shadow-xs"
                        : "text-[#101C49] hover:bg-[#EAF0FC]/70 hover:text-[#101C49]"
                        }`}
                    >
                      <Icon
                        className={`w-4 h-4 shrink-0 ${item.active ? "text-[#FDE61A]" : "text-[#5B6580]"
                          }`}
                      />
                      <span className="truncate">{item.label}</span>
                    </Link>
                  );
                })}
              </div>
            </div>
          ))}
        </nav>

        <div className="p-4 border-t border-[#DCE5F9] bg-[#F7F8FC] shrink-0 space-y-2">
          <div className="flex items-center gap-3 px-2 py-1.5">
            <div className="w-9 h-9 rounded-full bg-[#1A3399] text-white flex items-center justify-center shrink-0">
              <FiUser className="w-4 h-4 text-[#FDE61A]" />
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-xs font-bold text-[#101C49] truncate">
                {mounted ? user?.fullName || "Staff Member" : "Staff Member"}
              </p>
              <p className="text-[11px] text-[#5B6580] truncate">
                {mounted ? user?.email || "" : ""}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2 pt-1">
            <button
              type="button"
              onClick={() => setIsPasswordModalOpen(true)}
              className="flex items-center justify-center gap-1.5 px-2.5 py-2 rounded-xl text-[11px] font-bold uppercase tracking-wider text-[#101C49] bg-white hover:bg-[#EAF0FC] border border-[#DCE5F9] cursor-pointer"
            >
              <FiKey className="w-3.5 h-3.5 text-[#1A3399]" />
              <span>Password</span>
            </button>

            <button
              type="button"
              onClick={handleSignOut}
              className="flex items-center justify-center gap-1.5 px-2.5 py-2 rounded-xl text-[11px] font-bold uppercase tracking-wider text-[#101C49] hover:bg-red-50 hover:text-red-700 bg-white border border-[#DCE5F9] cursor-pointer"
            >
              <FiLogOut className="w-3.5 h-3.5 text-red-600" />
              <span>Sign Out</span>
            </button>
          </div>
        </div>
      </aside>

      <ChangePasswordModal
        isOpen={isPasswordModalOpen}
        onClose={() => setIsPasswordModalOpen(false)}
      />
    </>
  );
}
