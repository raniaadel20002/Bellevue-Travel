"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion, type Variants } from "framer-motion";
import { FiX, FiChevronRight, FiChevronDown } from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";
import { Dictionary } from "@/features/i18n/i18nConfig";
import { useSettingsMap } from "@/features/settings/useSettings";
import LanguageSwitcher from "./LanguageSwitcher";

interface NavLinkItem {
  key: string;
  label: string;
  href: string;
  hasDropdown?: boolean;
  dropdownItems?: { label: string; href: string }[];
}

interface AboutItem {
  label: string;
  href: string;
}

interface NavMobileMenuProps {
  isOpen: boolean;
  locale: string;
  pathname: string;
  dict: Dictionary;
  navLinks: NavLinkItem[];
  aboutDropdownItems?: AboutItem[];
  onClose: () => void;
}

const BRAND_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

const backdropVariants: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.24, ease: BRAND_EASE } },
  exit: { opacity: 0, transition: { duration: 0.2, ease: BRAND_EASE } },
};

const drawerVariants: Variants = {
  hidden: { x: "100%" },
  visible: { x: "0%", transition: { duration: 0.32, ease: BRAND_EASE } },
  exit: { x: "100%", transition: { duration: 0.25, ease: BRAND_EASE } },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, x: 14 },
  visible: (i: number) => ({
    opacity: 1,
    x: 0,
    transition: {
      delay: 0.08 + i * 0.035,
      duration: 0.24,
      ease: BRAND_EASE,
    },
  }),
};

export default function NavMobileMenu({
  isOpen,
  locale,
  pathname,
  dict,
  navLinks,
  onClose,
}: NavMobileMenuProps) {
  const shouldReduce = useReducedMotion();
  const isHomeActive = pathname === `/${locale}` || pathname === `/${locale}/`;
  const [expandedKey, setExpandedKey] = useState<string | null>(null);

  // Lock body scroll when mobile drawer is open
  useEffect(() => {
    if (isOpen) {
      const originalOverflow = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      return () => {
        document.body.style.overflow = originalOverflow;
      };
    }
  }, [isOpen]);

  const { getValue } = useSettingsMap();
  const whatsappNumber =
    getValue("contact.whatsapp").replace(/\D/g, "") || "201004829104";

  // Close on Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 xl:hidden">
          {/* Backdrop overlay */}
          <motion.div
            key="drawer-backdrop"
            variants={backdropVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            onClick={onClose}
            aria-hidden="true"
            className="fixed inset-0 bg-[#101C49]/50 backdrop-blur-xs"
          />

          {/* Drawer side panel */}
          <motion.aside
            key="drawer-panel"
            role="dialog"
            aria-modal="true"
            aria-label={dict.nav.mobileMenuAria}
            variants={shouldReduce ? undefined : drawerVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="fixed top-0 right-0 bottom-0 w-[86vw] max-w-[380px] h-full bg-white shadow-[-12px_0px_36px_0px_rgba(1,62,81,0.22)] flex flex-col z-50 font-sans"
          >
            {/* Drawer Header with Brand & Close Button */}
            <div className="flex items-center justify-between px-6 py-5 border-b border-gray-100 shrink-0 bg-white">
              <Link href={`/${locale}`} onClick={onClose} className="flex items-center gap-2.5">
                <div className="shrink-0 flex items-center justify-center">
                  <Image
                    src="/home/hero/logo.svg"
                    alt="Bellevue Travel"
                    width={32}
                    height={32}
                    className="w-7 h-7 object-contain"
                  />
                </div>
                <span className="font-heading italic text-lg font-bold tracking-tight text-[#101C49]">
                  Bellevue Travel
                </span>
              </Link>

              <button
                type="button"
                onClick={onClose}
                aria-label={dict.nav.menuCloseAriaLabel || "Close Menu"}
                className="w-10 h-10 rounded-full bg-[#EAF0FC] hover:bg-[#DCE5F9] text-[#101C49] flex items-center justify-center transition-colors cursor-pointer"
              >
                <FiX className="w-5 h-5" />
              </button>
            </div>

            {/* Scrollable Navigation Body */}
            <div className="flex-1 overflow-y-auto px-6 py-6 space-y-6 overscroll-contain">
              {/* Primary Navigation Links */}
              <nav className="flex flex-col space-y-1.5">
                <span className="text-[11px] font-bold text-[#888888] uppercase tracking-wider block mb-1 px-1">
                  {dict.nav.menuLabel}
                </span>
                {navLinks.map((link, i) => {
                  const isActive =
                    link.key === "home"
                      ? isHomeActive
                      : pathname.startsWith(link.href);
                  
                  const isExpanded = expandedKey === link.key;

                  if (link.hasDropdown && link.dropdownItems) {
                    return (
                      <motion.div
                        key={link.key}
                        custom={i}
                        variants={shouldReduce ? undefined : itemVariants}
                        initial="hidden"
                        animate="visible"
                      >
                        <button
                          onClick={() => setExpandedKey(isExpanded ? null : link.key)}
                          className={`w-full flex items-center justify-between px-4 py-3 rounded-2xl text-[15px] transition-all ${
                            isActive
                              ? "bg-[#101C49] text-[#FDE61A] font-bold shadow-xs"
                              : "text-[#101C49] font-semibold hover:bg-[#FAF7F2] hover:text-[#FDE61A]"
                          }`}
                        >
                          <span>{link.label}</span>
                          <FiChevronDown
                            className={`w-4 h-4 transition-transform ${
                              isExpanded ? "rotate-180" : ""
                            } ${isActive ? "text-[#FDE61A]" : "text-gray-400"}`}
                          />
                        </button>
                        
                        <AnimatePresence>
                          {isExpanded && (
                            <motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: "auto", opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{ duration: 0.2 }}
                              className="overflow-hidden"
                            >
                              <div className="pl-4 pr-2 py-1 space-y-1">
                                {link.dropdownItems.map((item) => (
                                  <Link
                                    key={item.href}
                                    href={item.href}
                                    onClick={onClose}
                                    className="block px-4 py-2.5 rounded-xl text-sm text-[#101C49] font-medium hover:bg-[#EAF0FC] transition-colors"
                                  >
                                    {item.label}
                                  </Link>
                                ))}
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </motion.div>
                    );
                  }

                  return (
                    <motion.div
                      key={link.key}
                      custom={i}
                      variants={shouldReduce ? undefined : itemVariants}
                      initial="hidden"
                      animate="visible"
                    >
                      <Link
                        href={link.href}
                        onClick={onClose}
                        className={`flex items-center justify-between px-4 py-3 rounded-2xl text-[15px] transition-all ${isActive
                          ? "bg-[#101C49] text-[#FDE61A] font-bold shadow-xs"
                          : "text-[#101C49] font-semibold hover:bg-[#FAF7F2] hover:text-[#FDE61A]"
                          }`}
                      >
                        <span>{link.label}</span>
                        <FiChevronRight
                          className={`w-4 h-4 transition-transform ${isActive ? "text-[#FDE61A]" : "text-gray-400"
                            }`}
                        />
                      </Link>
                    </motion.div>
                  );
                })}
              </nav>

              {/* Language Switcher Section */}
              <div className="pt-4 border-t border-gray-100">
                <LanguageSwitcher
                  variant="mobile"
                  onSelectLanguage={onClose}
                />
              </div>
            </div>

            {/* Pinned Bottom Footer Actions */}
            <div className="p-5 border-t border-gray-100 bg-[#FAF7F2]/60 shrink-0">
              <a
                href={`https://wa.me/${whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3 px-4 rounded-xl bg-white border border-[#25D366]/40 text-[#101C49] hover:bg-[#25D366]/10 text-xs font-semibold flex items-center justify-center gap-2 transition-colors shadow-2xs"
              >
                <FaWhatsapp className="w-4 h-4 text-[#25D366]" />
                <span>{dict.nav.whatsappConcierge}</span>
              </a>
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
