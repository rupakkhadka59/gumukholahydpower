"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { ChevronDown, Menu, X } from "lucide-react";
import { usePathname } from "next/navigation";
import NavDropdown from "@/components/layout/NavDropdown";
import NoticeBar from "@/components/layout/NoticeBar";
import { notices } from "@/lib/data";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isAboutMenuOpen, setIsAboutMenuOpen] = useState(false);
  const pathname = usePathname();

  const isHome = pathname === "/";

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // On home page: transparent on top → dark navy glass on scroll
  // On other pages: dark navy glass always (no pure-white nav)
  const navBg = isHome
    ? isScrolled
      ? "bg-[#0C3D5C]/95 backdrop-blur-md shadow-md"
      : "bg-transparent"
    : "bg-[#0C3D5C]/95 backdrop-blur-md shadow-sm";

  const textColor = "text-white/80 hover:text-white";
  const activeTextColor = "text-white";

  const navLinks = [
    { name: "Home", href: "/" },
    {
      name: "About Us",
      children: [
        { name: "Company Overview",       href: "/about" },
        { name: "Board of Directors",     href: "/about/board-of-directors" },
        { name: "Vision & Mission",       href: "/about/vision-mission" },
        { name: "Office Staff",           href: "/about/office-staffs" },
        { name: "Organization Structure", href: "/about/organization-structure" },
      ],
    },
    { name: "Our Project",   href: "/projects" },
    { name: "Reports",       href: "/reports" },
    { name: "Notice & News", href: "/news" },
    { name: "Gallery",       href: "/gallery" },
    { name: "Contact Us",    href: "/contact" },
  ];

  return (
    <nav
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${navBg}`}
    >
      {/* Notice ticker (hides when the page is scrolled) */}
      <NoticeBar notices={notices} collapsed={isScrolled} />

      {/* Thin teal top accent line */}
      <div
        className="absolute top-0 inset-x-0 h-0.5"
        style={{
          background:
            "linear-gradient(90deg, transparent, #134E5E 30%, #4CAF50 60%, transparent)",
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">

          {/* Logo */}
          <div className="flex-shrink-0 flex items-center">
            <Link href="/" className="flex items-center gap-2.5 group">
              <Image
                src="/logo.webp"
                alt="Gumukhola Bhayakure Hydropower Limited logo"
                width={48}
                height={48}
                className="h-11 w-11 rounded-full object-contain p-1 transition-transform group-hover:scale-105"
                style={{ background: "rgba(255,255,255,0.10)" }}
              />
              <span className="font-display font-bold text-sm sm:text-base lg:text-lg tracking-tight text-white leading-tight">
                <span className="block sm:inline">Gumukhola Bhayakure</span>{" "}
                <span className="block sm:inline">Hydropower Limited</span>
              </span>
            </Link>
          </div>

          {/* Desktop links */}
          <div className="hidden lg:flex sm:items-center sm:space-x-7">
            {navLinks.map((link) =>
              link.children ? (
                <div key={link.name} className="relative">
                  <NavDropdown
                    label={link.name}
                    items={link.children.map((child) => ({
                      label: child.name,
                      href: child.href,
                    }))}
                  />
                  {pathname.startsWith("/about") && (
                    <div
                      className="absolute -bottom-1 left-0 right-0 h-0.5 rounded-full"
                      style={{ background: "#4CAF50" }}
                    />
                  )}
                </div>
              ) : (
                <div key={link.name} className="relative">
                  <Link
                    href={link.href}
                    className={`text-sm font-medium transition-colors ${
                      pathname === link.href ? activeTextColor : textColor
                    }`}
                  >
                    {link.name}
                  </Link>
                  {/* Teal active underline */}
                  {pathname === link.href && (
                    <div
                      className="absolute -bottom-1 left-0 right-0 h-0.5 rounded-full"
                      style={{ background: "#4CAF50" }}
                    />
                  )}
                </div>
              )
            )}
          </div>

          {/* Mobile hamburger */}
          <div className="flex items-center lg:hidden">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 rounded-lg text-white/80 hover:text-white hover:bg-white/10 transition-colors"
              aria-label="Toggle navigation menu"
            >
              {isMobileMenuOpen ? (
                <X className="h-6 w-6" />
              ) : (
                <Menu className="h-6 w-6" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {isMobileMenuOpen && (
        <div
          className="lg:hidden absolute w-full shadow-2xl border-t"
          style={{
            background: "rgba(11,30,35,0.98)",
            borderColor: "rgba(255,255,255,0.08)",
          }}
        >
          <div className="px-3 pt-2 pb-4 space-y-0.5">
            {navLinks.map((link) => (
              <div key={link.name}>
                {link.children ? (
                  <>
                    <button
                      type="button"
                      aria-haspopup="true"
                      aria-expanded={isAboutMenuOpen}
                      aria-label="Toggle About Us submenu"
                      onClick={() => setIsAboutMenuOpen((open) => !open)}
                      className={`flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-base font-medium transition-colors ${
                        pathname.startsWith("/about")
                          ? "text-white bg-white/8"
                          : "text-white/70 hover:text-white hover:bg-white/5"
                      }`}
                    >
                      <span>{link.name}</span>
                      <ChevronDown
                        className={`h-5 w-5 transition-transform ${
                          isAboutMenuOpen ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                  </>
                ) : (
                  <Link
                    href={link.href ?? "#"}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className={`block rounded-lg px-3 py-2.5 text-base font-medium transition-colors ${
                      pathname === link.href
                        ? "text-white bg-white/8"
                        : "text-white/70 hover:text-white hover:bg-white/5"
                    }`}
                  >
                    {link.name}
                  </Link>
                )}
                {link.children && isAboutMenuOpen && (
                  <div
                    className="ml-4 mt-0.5 border-l pl-3 space-y-0.5"
                    style={{ borderColor: "rgba(76,175,80,0.30)" }}
                  >
                    {link.children.map((child) => (
                      <Link
                        key={child.href}
                        href={child.href}
                        onClick={() => {
                          setIsMobileMenuOpen(false);
                          setIsAboutMenuOpen(false);
                        }}
                        className="block rounded-lg px-3 py-2 text-sm text-white/60 transition-colors hover:bg-white/5 hover:text-white"
                      >
                        {child.name}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
}