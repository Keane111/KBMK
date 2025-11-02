"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

export function Header() {
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const sections = document.querySelectorAll<HTMLElement>("section[id]");

    const handleScroll = () => {
      let current = "home";
      sections.forEach((section) => {
        const sectionTop = section.offsetTop - 150; // biar gak ketutup header
        if (window.scrollY >= sectionTop) {
          current = section.getAttribute("id") || "home";
        }
      });
      setActiveSection(current);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    { href: "#home", label: "Home" },
    { href: "#about", label: "About Us" },
    { href: "#articles", label: "Articles" },
    { href: "#events", label: "Events" },
    { href: "#contact", label: "Contact" },
  ];

  const handleSmoothScroll = (e: React.MouseEvent<HTMLAnchorElement, MouseEvent>, href: string) => {
    e.preventDefault();
    const target = document.querySelector(href);
    if (target) {
      const headerOffset = 80; // tinggi header
      const targetPosition = target.getBoundingClientRect().top + window.scrollY - headerOffset;
      window.scrollTo({ top: targetPosition, behavior: "smooth" });
    }
  };

  return (
    <header className="bg-white shadow-sm sticky top-0 z-50 transition-all duration-300">
      <div className="container mx-auto px-4 py-0.5">
        <nav className="flex items-center justify-between">
          {/* LOGO */}
          <div className="flex items-center gap-3">
            <Image
              src="/images/LOGO KBMK.png"
              alt="KBMK Logo"
              width={100}
              height={30}
              className="object-contain"
              priority
            />
          </div>

          {/* NAV MENU */}
          <div className="hidden md:flex items-center gap-8 absolute left-1/2 transform -translate-x-1/2 text-2xl">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => handleSmoothScroll(e, item.href)}
                className={`font-semibold transition-all duration-200 ${
                  activeSection === item.href.replace("#", "")
                    ? "text-kbmk-red underline underline-offset-8 decoration-2"
                    : "text-gray-700 hover:text-kbmk-red"
                }`}
              >
                {item.label}
              </a>
            ))}
          </div>
        </nav>
      </div>
    </header>
  );
}
