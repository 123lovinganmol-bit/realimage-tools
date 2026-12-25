
import Link from "next/link";
import {
  ArrowUpRight,
  Image as ImageIcon,
  MoveUpRight,
  ShieldCheck,
} from "lucide-react";

const tools = [
  { name: "Image Resizer", href: "/image-resizer", number: "01" },
  { name: "Background Remover", href: "/background-remover", number: "02" },
  { name: "Image to PDF", href: "/image-to-pdf", number: "03" },
];

const informationLinks = [
  { name: "Privacy Policy", href: "/privacy-policy" },
  { name: "Terms of Service", href: "/terms-of-service" },
  { name: "Contact Us", href: "/contact" },
];

export default function Footer() {
  return (
    <footer className="relative isolate overflow-hidden border-t border-[#ded7c8] bg-[#f4f1e9] text-[#242424] transition-colors duration-300 dark:border-[#393832] dark:bg-[#171717] dark:text-[#f5f3ed]">
      {/* Background decoration */}
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute -right-40 -top-48 h-[500px] w-[500px] rounded-full bg-[#b89550]/[0.10] blur-[130px] dark:bg-[#b89550]/[0.08]" />
        <div className="absolute -bottom-52 -left-32 h-[420px] w-[420px] rounded-full bg-[#a8adb4]/[0.13] blur-[130px] dark:bg-[#a8adb4]/[0.055]" />

        <div
          className="absolute inset-0 opacity-[0.035] dark:opacity-[0.025]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(184,149,80,0.6) 1px, transparent 1px), linear-gradient(90deg, rgba(184,149,80,0.6) 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />
      </div>

      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Brand statement */}
        <div className="relative grid gap-9 border-b border-[#d8d1c3] py-16 sm:py-20 lg:grid-cols-[1.25fr_0.75fr] lg:items-end lg:gap-20 lg:py-24 dark:border-[#393832]">
          <div>
            <div className="mb-8 inline-flex items-center gap-3">
              <span className="h-px w-9 bg-[#b89550]" />
              <span className="text-[10px] font-bold uppercase tracking-[0.28em] text-[#92723b] dark:text-[#d2b878]">
                RealImage Tools
              </span>
            </div>

            <h2 className="max-w-3xl text-4xl font-extrabold leading-[1.12] tracking-tight text-[#202020] sm:text-5xl lg:text-[64px] dark:text-[#f5f3ed]">
              Better tools.
              <br />
              <span className="bg-gradient-to-r from-[#92723b] via-[#b89550] to-[#8b929c] bg-clip-text text-transparent dark:from-[#e1ce9e] dark:via-[#c4a15a] dark:to-[#a8adb4]">
                Better image work.
              </span>
            </h2>
          </div>

          <div className="relative z-10 max-w-md lg:pb-2">
            <p className="text-sm leading-7 text-[#65635d] sm:text-base dark:text-[#aaa79e]">
              Everything you need for everyday image editing, brought
              together in one place. Simple tools, practical features,
              and a smoother experience.
            </p>

            <Link
              href="/#tools"
              className="group mt-7 inline-flex items-center gap-3 border-b border-[#b89550]/60 pb-2 text-sm font-bold text-[#92723b] transition-colors hover:text-[#705323] dark:text-[#d2b878] dark:hover:text-[#ead7a6]"
            >
              Explore our tools
              <MoveUpRight
                size={16}
                className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </Link>
          </div>

          <div className="pointer-events-none absolute right-0 top-12 hidden text-[#b89550] opacity-[0.07] dark:text-[#d2b878] lg:block">
            <ImageIcon size={190} strokeWidth={0.65} />
          </div>
        </div>

        {/* Main navigation */}
        <div className="grid gap-12 border-b border-[#d8d1c3] py-14 sm:grid-cols-2 lg:grid-cols-[1.2fr_0.8fr_0.8fr] lg:gap-16 lg:py-16 dark:border-[#393832]">
          {/* Brand */}
          <div>
            <Link href="/" className="group inline-flex items-center gap-3">
              <span className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#b89550]/50 bg-gradient-to-br from-[#e1ce9e] via-[#b89550] to-[#92723b] text-[#171717] shadow-[0_8px_25px_rgba(184,149,80,0.16)] transition-transform duration-300 group-hover:rotate-[-4deg]">
                <ImageIcon size={23} strokeWidth={1.9} />
              </span>

              <span className="text-xl font-extrabold tracking-tight text-[#202020] dark:text-white">
                RealImage{" "}
                <span className="bg-gradient-to-r from-[#92723b] to-[#858c96] bg-clip-text text-transparent dark:from-[#d2b878] dark:to-[#a8adb4]">
                  Tools
                </span>
              </span>
            </Link>

            <p className="mt-6 max-w-xs text-sm leading-7 text-[#68665f] dark:text-[#aaa79e]">
              Your everyday destination for useful online image tools.
              Get more done with less effort.
            </p>

            <div className="mt-7 inline-flex items-center gap-2.5 rounded-lg border border-[#d8d1c3] bg-white/65 px-3.5 py-3 dark:border-[#3d3b35] dark:bg-[#222222]">
              <ShieldCheck size={16} className="text-[#a98743] dark:text-[#c4a15a]" />
              <span className="text-xs font-medium tracking-wide text-[#65635d] dark:text-[#c2c0ba]">
                Built with simplicity in mind
              </span>
            </div>
          </div>

          {/* Tools */}
          <div>
            <div className="mb-7 flex items-center justify-between border-b border-[#d8d1c3] pb-4 dark:border-[#393832]">
              <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-[#292929] dark:text-[#eee9dc]">
                Explore Tools
              </h3>
              <span className="text-[10px] font-semibold tracking-widest text-[#969187] dark:text-[#77766f]">
                01 — 03
              </span>
            </div>

            <ul className="space-y-5">
              {tools.map((tool) => (
                <li key={tool.href}>
                  <Link
                    href={tool.href}
                    className="group flex items-center gap-4"
                  >
                    <span className="text-[10px] font-semibold tabular-nums text-[#99938a] transition-colors group-hover:text-[#a98743] dark:text-[#8f949b] dark:group-hover:text-[#c4a15a]">
                      {tool.number}
                    </span>

                    <span className="flex-1 text-sm font-medium text-[#55534e] transition-colors group-hover:text-[#92723b] dark:text-[#b9b6ad] dark:group-hover:text-[#e1ce9e]">
                      {tool.name}
                    </span>

                    <ArrowUpRight
                      size={15}
                      className="text-[#99938a] transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[#a98743] dark:text-[#77766f] dark:group-hover:text-[#c4a15a]"
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Information */}
          <div>
            <div className="mb-7 border-b border-[#d8d1c3] pb-4 dark:border-[#393832]">
              <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-[#292929] dark:text-[#eee9dc]">
                Information
              </h3>
            </div>

            <ul className="space-y-5">
              {informationLinks.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="group inline-flex items-center gap-2 text-sm font-medium text-[#55534e] transition-colors hover:text-[#92723b] dark:text-[#b9b6ad] dark:hover:text-[#e1ce9e]"
                  >
                    {item.name}
                    <ArrowUpRight
                      size={13}
                      className="opacity-0 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:opacity-100"
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col gap-4 py-7 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs leading-6 text-[#858078] dark:text-[#85837b]">
            © {new Date().getFullYear()}{" "}
            <span className="font-semibold text-[#92723b] dark:text-[#c4a15a]">
              RealImage Tools
            </span>
            . All rights reserved.
          </p>

          <div className="flex items-center gap-3">
            <span className="h-1.5 w-1.5 rounded-full bg-[#b89550]" />
            <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#858078] dark:text-[#929087]">
              Image editing, made simpler
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
