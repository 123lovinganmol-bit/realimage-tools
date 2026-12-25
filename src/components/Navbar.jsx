
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useSyncExternalStore } from "react";
import { useTheme } from "next-themes";
import {
  Menu,
  X,
  Sun,
  Moon,
  Image as ImageIcon,
  ArrowUpRight,
  Sparkles,
} from "lucide-react";

const navigation = [
  { name: "Home", href: "/" },
  { name: "Image Resizer", href: "/image-resizer" },
  { name: "Background Remover", href: "/background-remover" },
  { name: "Image to PDF", href: "/image-to-pdf" },
];

const subscribe = () => () => {};

export default function Navbar() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const mounted = useSyncExternalStore(
    subscribe,
    () => true,
    () => false
  );

  const { resolvedTheme, setTheme } = useTheme();

  const isActive = (href) => pathname === href;

  const toggleTheme = () => {
    setTheme(resolvedTheme === "dark" ? "light" : "dark");
  };

  const closeMenu = () => setMobileMenuOpen(false);

  return (
    <header className="sticky top-0 z-50 border-b border-[#e7dfcd]/80 bg-[#fffefa]/90 shadow-[0_4px_25px_rgba(70,55,30,0.06)] backdrop-blur-2xl transition-colors duration-300 dark:border-[#44413a]/80 dark:bg-[#171717]/90">
      <nav
        aria-label="Main navigation"
        className="mx-auto flex h-[68px] max-w-7xl items-center justify-between px-4 sm:px-6 lg:h-[82px] lg:px-10"
      >
        {/* BRAND */}
        <Link
          href="/"
          onClick={closeMenu}
          aria-label="Realimage Tools home"
          className="group flex shrink-0 items-center gap-2.5"
        >
          <span className="relative flex h-10 w-10 items-center justify-center overflow-hidden rounded-[14px] border border-[#d7bd82] bg-gradient-to-br from-[#8f7138] via-[#c4a15a] to-[#e1ce9e] text-white shadow-lg shadow-[#b89550]/20 transition-all duration-300 group-hover:-rotate-6 group-hover:scale-105 sm:h-11 sm:w-11">
            <ImageIcon size={22} strokeWidth={2.1} />
            <Sparkles
              size={10}
              className="absolute right-1 top-1 text-[#fff0c9]"
            />
            <span className="absolute inset-x-2 bottom-0 h-px bg-white/70" />
          </span>

          <span className="whitespace-nowrap text-[18px] font-extrabold tracking-[-0.8px] text-[#25231f] dark:text-[#f5f1e8] sm:text-[21px]">
            Realimage
            <span className="bg-gradient-to-r from-[#a98743] via-[#c4a15a] to-[#8f7138] bg-clip-text text-transparent">
              {" "}Tools
            </span>
            <span className="ml-0.5 text-[#b89550]">.</span>
          </span>
        </Link>

        {/* DESKTOP NAVIGATION */}
        <div className="hidden items-center gap-1 rounded-full border border-[#e6e0d3] bg-[#f5f3ed] p-1 dark:border-[#44413a] dark:bg-[#252525] lg:flex">
          {navigation.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              aria-current={isActive(item.href) ? "page" : undefined}
              className={`relative rounded-full px-4 py-2.5 text-[13px] font-semibold transition-all duration-300 ${
                isActive(item.href)
                  ? "bg-white text-[#98783e] shadow-sm ring-1 ring-[#e5dcc9] dark:bg-[#393630] dark:text-[#e2c47f] dark:ring-[#555044]"
                  : "text-[#66635c] hover:bg-white hover:text-[#a98743] dark:text-[#c2beb5] dark:hover:bg-[#393939] dark:hover:text-[#e2c47f]"
              }`}
            >
              {item.name}
            </Link>
          ))}
        </div>

        {/* ACTIONS */}
        <div className="flex shrink-0 items-center gap-2 sm:gap-3">
          {/* THEME BUTTON */}
          <button
            type="button"
            onClick={toggleTheme}
            disabled={!mounted}
            aria-label={
              mounted
                ? `Switch to ${resolvedTheme === "dark" ? "light" : "dark"} theme`
                : "Change theme"
            }
            title={
              mounted
                ? `Switch to ${resolvedTheme === "dark" ? "light" : "dark"} theme`
                : "Change theme"
            }
            className="flex h-10 w-10 items-center justify-center rounded-full border border-[#e4ddcf] bg-white text-[#716b5e] shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-[#c4a15a] hover:bg-[#f8f3e8] hover:text-[#a98743] disabled:opacity-50 dark:border-[#49463f] dark:bg-[#252525] dark:text-[#d1c8b5] dark:hover:border-[#b89550] dark:hover:bg-[#35312a]"
          >
            {mounted ? (
              resolvedTheme === "dark" ? (
                <Sun size={18} />
              ) : (
                <Moon size={18} />
              )
            ) : (
              <span className="h-[18px] w-[18px]" />
            )}
          </button>

          {/* DESKTOP CTA */}
          <Link
            href="/image-resizer"
            className="group hidden items-center gap-2 rounded-full border border-[#c9aa68] bg-gradient-to-r from-[#a98743] via-[#c4a15a] to-[#a98743] px-5 py-3 text-[13px] font-bold text-white shadow-lg shadow-[#b89550]/20 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-[#b89550]/30 lg:inline-flex"
          >
            Get Started
            <ArrowUpRight
              size={16}
              className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </Link>

          {/* MOBILE MENU BUTTON */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation"
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#e4ddcf] bg-white text-[#716b5e] shadow-sm transition-all duration-200 hover:border-[#c4a15a] hover:bg-[#f8f3e8] hover:text-[#a98743] dark:border-[#49463f] dark:bg-[#252525] dark:text-[#d1c8b5] dark:hover:bg-[#35312a] lg:hidden"
          >
            {mobileMenuOpen ? <X size={21} /> : <Menu size={21} />}
          </button>
        </div>
      </nav>

      {/* MOBILE MENU */}
      <div
        id="mobile-navigation"
        aria-hidden={!mobileMenuOpen}
        className={`grid overflow-hidden border-t border-[#e7dfcd]/80 bg-[#fffefa]/95 backdrop-blur-xl transition-[grid-template-rows,opacity] duration-300 ease-in-out dark:border-[#44413a] dark:bg-[#171717]/95 lg:hidden ${
          mobileMenuOpen
            ? "grid-rows-[1fr] opacity-100"
            : "pointer-events-none grid-rows-[0fr] opacity-0"
        }`}
      >
        <div className="min-h-0 overflow-hidden">
          <div className="mx-auto flex max-w-7xl flex-col gap-1 px-4 py-4 sm:px-6">
            <div className="mb-3 flex items-center gap-2 px-3">
              <span className="h-1.5 w-1.5 rounded-full bg-[#b89550]" />
              <p className="text-[10px] font-bold uppercase tracking-[2px] text-[#999184] dark:text-[#918a7d]">
                Explore our tools
              </p>
            </div>

            {navigation.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                onClick={closeMenu}
                tabIndex={mobileMenuOpen ? 0 : -1}
                aria-current={isActive(item.href) ? "page" : undefined}
                className={`flex min-h-12 items-center justify-between rounded-xl px-4 py-3 text-sm font-semibold transition-all duration-200 ${
                  isActive(item.href)
                    ? "bg-[#f3eddf] text-[#98783e] dark:bg-[#383329] dark:text-[#e2c47f]"
                    : "text-[#57544e] hover:bg-[#f5f3ed] hover:text-[#a98743] dark:text-[#d1cdc4] dark:hover:bg-[#292929]"
                }`}
              >
                {item.name}
                {isActive(item.href) && (
                  <span className="h-2 w-2 rounded-full bg-[#b89550]" />
                )}
              </Link>
            ))}

            <Link
              href="/image-resizer"
              onClick={closeMenu}
              tabIndex={mobileMenuOpen ? 0 : -1}
              className="mt-3 flex min-h-12 items-center justify-center gap-2 rounded-xl border border-[#c9aa68] bg-gradient-to-r from-[#a98743] via-[#c4a15a] to-[#a98743] px-4 py-3 text-sm font-bold text-white shadow-lg shadow-[#b89550]/20 transition-all duration-300 hover:shadow-xl"
            >
              Get Started
              <ArrowUpRight size={17} />
            </Link>

            <p className="mt-3 text-center text-[11px] text-[#999184] dark:text-[#918a7d]">
              Powerful image tools. Simple to use.
            </p>
          </div>
        </div>
      </div>
    </header>
  );
}
