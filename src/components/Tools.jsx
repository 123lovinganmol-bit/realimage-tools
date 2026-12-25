
import Link from "next/link";
import {
  Maximize2,
  Image as ImageIcon,
  FileText,
  ArrowUpRight,
  Check,
  Sparkles,
} from "lucide-react";

const tools = [
  {
    number: "01",
    title: "Free Image Resizer",
    description:
      "Resize JPG, PNG, and WebP images online for free. Adjust image dimensions while maintaining the original aspect ratio.",
    href: "/image-resizer",
    icon: Maximize2,
    label: "IMAGE RESIZING",
  },
  {
    number: "02",
    title: "Free Background Remover",
    description:
      "Remove image backgrounds online with AI. Create transparent background images and download clean PNG results.",
    href: "/background-remover",
    icon: ImageIcon,
    label: "BACKGROUND REMOVAL",
  },
  {
    number: "03",
    title: "Free Image to PDF Converter",
    description:
      "Convert one or multiple JPG, PNG, and WebP images into a single PDF document online for free.",
    href: "/image-to-pdf",
    icon: FileText,
    label: "PDF CONVERSION",
  },
];

function ToolPreview({ number }) {
  if (number === "01") {
    return (
      <div className="relative flex h-[155px] items-center justify-center overflow-hidden rounded-xl border border-[#e7dfcf] bg-gradient-to-br from-[#f8f5ed] to-[#eee8db] dark:border-[#4b463b] dark:from-[#302d27] dark:to-[#252525]">
        <div className="absolute left-5 top-4 text-[9px] font-bold tracking-[0.16em] text-[#9a865e]">
          IMAGE DIMENSIONS
        </div>

        <div className="relative flex h-[90px] w-[90px] items-center justify-center border-2 border-[#b89550] bg-white shadow-[0_8px_20px_rgba(100,75,35,0.12)] dark:bg-[#38352e]">
          <div className="absolute inset-2 border border-dashed border-[#b89550]/60" />
          <Maximize2 size={27} strokeWidth={1.5} className="text-[#a98743]" />
          <span className="absolute -bottom-5 left-1/2 -translate-x-1/2 whitespace-nowrap text-[9px] font-semibold text-[#8d7850]">
            1920 × 1080
          </span>
        </div>

        <div className="absolute bottom-4 right-4 rounded-md border border-[#e1d7c3] bg-white/90 px-2.5 py-1.5 text-[9px] font-semibold text-[#8b7445] shadow-sm dark:border-[#514936] dark:bg-[#39352c] dark:text-[#d2b878]">
          Maintain Ratio
        </div>
      </div>
    );
  }

  if (number === "02") {
    return (
      <div className="relative flex h-[155px] items-center justify-center overflow-hidden rounded-xl border border-[#e1e1dc] bg-[#f2f1ed] dark:border-[#49463f] dark:bg-[#292929]">
        <div
          className="absolute inset-0 opacity-40 dark:opacity-20"
          style={{
            backgroundImage:
              "linear-gradient(45deg,#c9c9c9 25%,transparent 25%),linear-gradient(-45deg,#c9c9c9 25%,transparent 25%),linear-gradient(45deg,transparent 75%,#c9c9c9 75%),linear-gradient(-45deg,transparent 75%,#c9c9c9 75%)",
            backgroundSize: "18px 18px",
            backgroundPosition: "0 0,0 9px,9px -9px,-9px 0px",
          }}
        />

        <div className="relative flex h-[96px] w-[145px] items-center justify-center rounded-lg border border-white/80 bg-gradient-to-br from-[#e9dfcb] to-[#c8b58f] shadow-[0_8px_22px_rgba(80,65,35,0.18)] dark:border-[#63573f] dark:from-[#77694e] dark:to-[#423a2d]">
          <ImageIcon size={44} strokeWidth={1.3} className="text-white drop-shadow-md" />

          <span className="absolute -bottom-2 -right-2 flex h-8 w-8 items-center justify-center rounded-full border-2 border-[#f2f1ed] bg-[#b89550] text-white shadow-md dark:border-[#292929]">
            <Check size={15} strokeWidth={2.5} />
          </span>
        </div>

        <div className="absolute left-4 top-4 rounded-md border border-[#ddd5c6] bg-white/90 px-2.5 py-1.5 text-[9px] font-semibold text-[#8b7445] shadow-sm dark:border-[#514936] dark:bg-[#39352c] dark:text-[#d2b878]">
          Transparent PNG
        </div>
      </div>
    );
  }

  return (
    <div className="relative flex h-[155px] items-center justify-center overflow-hidden rounded-xl border border-[#e7dfcf] bg-gradient-to-br from-[#f8f5ed] to-[#eee8db] dark:border-[#4b463b] dark:from-[#302d27] dark:to-[#252525]">
      <div className="absolute left-5 top-4 text-[9px] font-bold tracking-[0.16em] text-[#9a865e]">
        DOCUMENT EXPORT
      </div>

      <div className="relative">
        <div className="absolute -left-7 top-3 h-[83px] w-[65px] rotate-[-12deg] rounded-md border border-[#d8cdb9] bg-white/70 shadow-sm dark:border-[#514936] dark:bg-[#454139]" />

        <div className="relative flex h-[92px] w-[72px] flex-col items-center justify-center rounded-md border border-[#ded5c6] bg-white shadow-[0_8px_20px_rgba(100,75,35,0.12)] dark:border-[#514936] dark:bg-[#39352c]">
          <FileText size={34} strokeWidth={1.3} className="text-[#b89550]" />
          <span className="mt-1 text-[10px] font-extrabold tracking-wider text-[#a98743]">
            PDF
          </span>
        </div>
      </div>

      <div className="absolute bottom-4 right-4 rounded-md border border-[#e1d7c3] bg-white/90 px-2.5 py-1.5 text-[9px] font-semibold text-[#8b7445] shadow-sm dark:border-[#514936] dark:bg-[#39352c] dark:text-[#d2b878]">
        Ready to Download
      </div>
    </div>
  );
}

export default function Tools() {
  return (
    <section
      id="tools"
      className="relative overflow-hidden bg-[#f5f3ed] py-16 dark:bg-[#1b1b1b] sm:py-20 lg:py-24"
    >
      {/* Background decoration */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
      >
        <div className="absolute -right-48 top-0 h-[450px] w-[450px] rounded-full bg-[#d9c79e]/20 blur-[110px] dark:bg-[#b89550]/[0.06]" />
        <div className="absolute -bottom-48 -left-40 h-[420px] w-[420px] rounded-full bg-[#cbd0d5]/30 blur-[110px] dark:bg-[#a8adb4]/[0.05]" />
      </div>

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">

        {/* Section heading */}
        <div className="mx-auto mb-12 max-w-2xl text-center sm:mb-14">
          <div className="mb-5 inline-flex items-center gap-2.5 rounded-full border border-[#dfcfaa] bg-[#f2ecdf] px-4 py-2 dark:border-[#6d5a35]/60 dark:bg-[#332d22]">
            <Sparkles size={13} className="text-[#a98743] dark:text-[#e2c47f]" />
            <span className="text-[11px] font-bold uppercase tracking-[0.15em] text-[#98783e] dark:text-[#e2c47f]">
              Our Image Tools
            </span>
          </div>

          <h2 className="text-3xl font-extrabold leading-tight tracking-[-0.045em] text-[#24221e] dark:text-[#f5f3ed] sm:text-4xl lg:text-[2.65rem]">
            Everything You Need
            <span className="block bg-gradient-to-r from-[#98783e] via-[#c4a15a] to-[#8f7138] bg-clip-text text-transparent">
              to Work with Images
            </span>
          </h2>

          <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-[#716d64] dark:text-[#bdb9b0] sm:text-base">
            Resize images, remove backgrounds and convert pictures
            into PDF files with practical tools designed to make
            everyday image editing easier.
          </p>
        </div>

        {/* Tool cards */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {tools.map((tool) => {
            const Icon = tool.icon;

            return (
              <Link
                key={tool.number}
                href={tool.href}
                className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-[#e2d9c8] bg-[#fffefa] p-4 shadow-[0_8px_28px_rgba(70,55,30,0.045)] transition-all duration-300 hover:-translate-y-1.5 hover:border-[#b89550] hover:shadow-[0_20px_45px_rgba(90,70,35,0.12)] dark:border-[#454139] dark:bg-[#252525] dark:hover:border-[#b89550] dark:hover:shadow-[0_20px_45px_rgba(0,0,0,0.25)] sm:p-5"
              >
                {/* Top accent */}
                <div className="absolute left-0 top-0 h-[3px] w-full bg-gradient-to-r from-[#98783e] via-[#d2b878] to-[#a8adb4] opacity-70 transition-opacity duration-300 group-hover:opacity-100" />

                {/* Preview */}
                <ToolPreview number={tool.number} />

                {/* Card details */}
                <div className="flex flex-1 flex-col px-1 pb-1 pt-6">
                  <div className="mb-3 flex items-center justify-between">
                    <span className="text-[10px] font-bold uppercase tracking-[0.15em] text-[#a98743] dark:text-[#d2b878]">
                      {tool.label}
                    </span>

                    <span className="text-xs font-semibold tracking-wider text-[#b6b0a4] dark:text-[#77736b]">
                      {tool.number}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold tracking-[-0.025em] text-[#292721] transition-colors duration-300 group-hover:text-[#98783e] dark:text-[#f0ede5] dark:group-hover:text-[#e2c47f]">
                    {tool.title}
                  </h3>

                  <p className="mt-3 flex-1 text-sm leading-7 text-[#716d64] dark:text-[#b8b5ad]">
                    {tool.description}
                  </p>

                  {/* Footer */}
                  <div className="mt-6 flex items-center justify-between border-t border-[#eae5dc] pt-5 dark:border-[#41403b]">
                    <span className="text-sm font-bold text-[#98783e] dark:text-[#d2b878]">
                      Explore Tool
                    </span>

                    <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[#e5dac1] bg-[#f8f5ed] text-[#98783e] transition-all duration-300 group-hover:border-[#b89550] group-hover:bg-[#b89550] group-hover:text-white dark:border-[#514936] dark:bg-[#302b22] dark:text-[#d2b878] dark:group-hover:bg-[#b89550] dark:group-hover:text-white">
                      <ArrowUpRight
                        size={17}
                        className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                      />
                    </span>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>

        {/* Bottom detail */}
        <div className="mt-12 flex items-center justify-center gap-4">
          <span className="h-px w-12 bg-gradient-to-r from-transparent to-[#c4a15a]" />
          <p className="text-center text-[11px] font-semibold uppercase tracking-[0.12em] text-[#928c80] dark:text-[#99948a]">
            Simple, Fast & Accessible
          </p>
          <span className="h-px w-12 bg-gradient-to-l from-transparent to-[#c4a15a]" />
        </div>
      </div>
    </section>
  );
}
