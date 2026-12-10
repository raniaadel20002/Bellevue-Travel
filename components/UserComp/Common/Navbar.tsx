"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence, useReducedMotion, type Variants } from "framer-motion";
import { FiShoppingCart, FiChevronDown, FiMenu, FiX } from "react-icons/fi";
import { useLocale } from "@/shared/providers/LocaleProvider";
import { useCartStore } from "@/features/cart/useCartStore";
import { useModalDismiss } from "@/shared/utils/useModalDismiss";
import LanguageSwitcher from "./LanguageSwitcher";
import NavMobileMenu from "./NavMobileMenu";

const BRAND_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

const logoVariants: Variants = {
  hidden: { opacity: 0, x: -16 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.36, ease: BRAND_EASE },
  },
};

const navLinkVariants: Variants = {
  hidden: { opacity: 0, y: -8 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: 0.06 + i * 0.04,
      duration: 0.28,
      ease: BRAND_EASE,
    },
  }),
};

const dropdownVariants: Variants = {
  hidden: { opacity: 0, y: -6, scale: 0.98 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.18, ease: BRAND_EASE },
  },
  exit: {
    opacity: 0,
    y: -4,
    scale: 0.98,
    transition: { duration: 0.14, ease: BRAND_EASE },
  },
};

export default function Navbar() {
  const pathname = usePathname();
  const { locale, dictionary: dict } = useLocale();
  const { items: cartItems, hasHydrated } = useCartStore();
  const [isTripsOpen, setIsTripsOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const shouldReduce = useReducedMotion();

  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useModalDismiss({
    isOpen: isMobileMenuOpen,
    onClose: () => setIsMobileMenuOpen(false),
  });

  const navLinks = [
    { key: "home", label: dict.nav.home || "Home", href: `/${locale}` },
    { 
      key: "trips", 
      label: dict.nav.trips || "Trips", 
      href: `/${locale}/trips`,
      hasDropdown: true,
      dropdownItems: [
        { label: dict.nav.groupTrips || "Group Trips", href: `/${locale}/trips?isPrivate=false` },
        { label: dict.nav.privateTrips || "Private Trips", href: `/${locale}/trips?isPrivate=true` },
      ]
    },
    { key: "destinations", label: dict.nav.destinations || "Destinations", href: `/${locale}/destinations` },
    { key: "divingCourses", label: dict.nav.divingCourses || "Diving Courses", href: `/${locale}/diving-courses` },
    { key: "accommodation", label: dict.nav.accommodation || "Accommodation", href: `/${locale}/accommodation` },
    { key: "transfers", label: dict.nav.transfers || "Transfers", href: `/${locale}/transfers` },
    { key: "flights", label: dict.nav.flights || "Flights", href: `/${locale}/flights` }
  ];

  const isHomeActive = pathname === `/${locale}` || pathname === `/${locale}/` || pathname === "/";

  return (
    <header
      className={`z-50 w-full transition-all duration-300 ${isHomeActive
        ? `fixed top-0 left-0 right-0 ${!isScrolled
          ? "bg-transparent border-none shadow-none"
          : "bg-white border-b border-[#888888]/20 shadow-[0px_2px_12px_0px_rgba(0,0,0,0.05)]"
        }`
        : "sticky top-0 bg-white border-b border-[#888888]/20 shadow-[0px_2px_12px_0px_rgba(0,0,0,0.05)]"
        }`}
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 h-20 sm:h-24 flex items-center justify-between">
        {/* Brand Logo */}
        <motion.div
          variants={shouldReduce ? undefined : logoVariants}
          initial="hidden"
          animate="visible"
        >
          <Link href={`/${locale}`} className="flex items-center gap-2.5 sm:gap-3 group outline-none focus:outline-none focus-visible:outline-none">
            <div className="shrink-0 flex items-center justify-center">
              <Image
                src="/home/hero/logo.svg"
                alt="Bellevue Travel"
                width={36}
                height={36}
                className="w-8 h-8 sm:w-9 sm:h-9 object-contain"
              />
            </div>
            <span className="font-heading italic text-xl sm:text-2xl font-bold tracking-tight text-[#101C49] transition-colors">
              Bellevue Travel
            </span>
          </Link>
        </motion.div>

        {/* Desktop Navigation Links */}
        <nav className="hidden lg:flex items-center gap-5 xl:gap-7 2xl:gap-8 font-sans text-sm xl:text-[15px]">
          {navLinks.map((link, i) => {
            const isActive =
              link.key === "home"
                ? isHomeActive
                : pathname.startsWith(link.href);

            if (link.hasDropdown && link.dropdownItems) {
              return (
                <motion.div
                  key={link.key}
                  custom={i}
                  variants={shouldReduce ? undefined : navLinkVariants}
                  initial="hidden"
                  animate="visible"
                  className="relative"
                  onMouseEnter={() => setIsTripsOpen(true)}
                  onMouseLeave={() => setIsTripsOpen(false)}
                >
                  <button
                    className={`flex items-center gap-1 transition-colors whitespace-nowrap ${
                      isActive
                        ? "text-[#FDE61A] font-bold"
                        : "text-[#101C49] font-semibold hover:text-[#FDE61A]"
                    }`}
                  >
                    {link.label}
                    <FiChevronDown className={`w-4 h-4 transition-transform ${isTripsOpen ? "rotate-180" : ""}`} />
                  </button>

                  <AnimatePresence>
                    {isTripsOpen && (
                      <motion.div
                        variants={shouldReduce ? undefined : dropdownVariants}
                        initial="hidden"
                        animate="visible"
                        exit="exit"
                        className="absolute top-full left-0 mt-2 w-48 bg-white rounded-xl shadow-lg border border-gray-100 py-2 z-50"
                      >
                        {link.dropdownItems.map((item) => (
                          <Link
                            key={item.href}
                            href={item.href}
                            className="block px-4 py-2.5 text-sm text-[#101C49] font-semibold hover:bg-[#FAF7F2] hover:text-[#FDE61A] transition-colors"
                          >
                            {item.label}
                          </Link>
                        ))}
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
                variants={shouldReduce ? undefined : navLinkVariants}
                initial="hidden"
                animate="visible"
              >
                <Link
                  href={link.href}
                  className={`transition-colors whitespace-nowrap ${isActive
                    ? "text-[#FDE61A] font-bold"
                    : "text-[#101C49] font-semibold hover:text-[#FDE61A]"
                    }`}
                >
                  {link.label}
                </Link>
              </motion.div>
            );
          })}
        </nav>

        {/* Right CTA Actions */}
        <div className="flex items-center gap-2.5 sm:gap-3">
          <LanguageSwitcher variant="circle" />

          <Link
            href={`/${locale}/cart`}
            aria-label={dict.nav.cartAriaLabel}
            className="relative w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-[#EAF0FC] flex items-center justify-center text-[#101C49] hover:bg-[#F7F8FC] transition-colors shadow-xs"
          >
            <FiShoppingCart className="w-5 h-5" />
            {hasHydrated && cartItems.length > 0 && (
              <span className="absolute -top-1 -right-1 min-w-[18px] h-[18px] px-1 rounded-full bg-[#101C49] text-white text-[10px] font-bold flex items-center justify-center border-2 border-white shadow-xs font-sans">
                {cartItems.length > 99 ? "99+" : cartItems.length}
              </span>
            )}
          </Link>

          <Link
            href={`/${locale}/contact`}
            className="hidden md:inline-flex items-center justify-center px-6 py-2.5 rounded-full bg-[#1A3399] hover:bg-[#1A3399] text-white text-sm font-semibold font-sans transition-colors shadow-xs cursor-pointer"
          >
            {dict.nav.contactUs}
          </Link>

          <button
            type="button"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label={
              isMobileMenuOpen
                ? dict.nav.menuCloseAriaLabel
                : dict.nav.menuOpenAriaLabel
            }
            className="lg:hidden w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-white flex items-center justify-center text-[#101C49] hover:bg-[#F7F8FC] transition-colors shadow-xs cursor-pointer"
          >
            {isMobileMenuOpen ? (
              <FiX className="w-5 h-5" />
            ) : (
              <FiMenu className="w-5 h-5" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <NavMobileMenu
        isOpen={isMobileMenuOpen}
        locale={locale}
        pathname={pathname}
        dict={dict}
        navLinks={navLinks}
        aboutDropdownItems={[]}
        onClose={() => setIsMobileMenuOpen(false)}
      />
    </header>
  );
}
