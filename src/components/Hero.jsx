
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";

const features = [
  "Image Resizer",
  "Background Remover",
  "Image to PDF",
];

export default function Hero() {
  return (
    <section className="relative isolate overflow-hidden border-b border-[#e7e1d5] bg-[#f8f7f3] dark:border-[#393939] dark:bg-[#171717]">

      {/* Background accents */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
      >
        <div className="absolute -right-32 -top-40 h-[480px] w-[480px] rounded-full bg-[#e9d9b5]/40 blur-[110px] dark:bg-[#8f7138]/10" />

        <div className="absolute -bottom-48 left-[30%] h-[400px] w-[400px] rounded-full bg-[#d9dce0]/50 blur-[110px] dark:bg-[#a8adb4]/10" />

        <div className="absolute left-0 top-0 h-full w-full bg-[radial-gradient(ellipse_at_20%_20%,rgba(196,161,90,0.06),transparent_55%)]" />
      </div>

      <div className="mx-auto grid max-w-7xl items-center gap-8 px-5 py-9 sm:px-8 sm:py-12 lg:grid-cols-[0.92fr_1.08fr] lg:gap-8 lg:px-10 lg:py-14">

        {/* Hero Content */}
        <div className="relative z-10 mx-auto w-full max-w-xl text-center lg:mx-0 lg:text-left">

          {/* Eyebrow */}
          <div className="mb-5 inline-flex items-center gap-2.5 rounded-full border border-[#dfcfaa] bg-[#f2ecdf] px-4 py-2 dark:border-[#6d5a35]/60 dark:bg-[#332d22]">
            <span className="h-2 w-2 rounded-full bg-gradient-to-r from-[#98783e] to-[#d2b878]" />

            <span className="text-[11px] font-bold uppercase tracking-[0.15em] text-[#98783e] dark:text-[#e2c47f]">
              Simple Online Image Tools
            </span>
          </div>

          {/* Main Heading */}
          <h1 className="text-[2.45rem] font-extrabold leading-[1.14] tracking-[-0.045em] text-[#24221e] dark:text-[#f5f3ed] sm:text-5xl lg:text-[3.65rem]">
            Everything you need

            <span className="mt-1 block bg-gradient-to-r from-[#98783e] via-[#c4a15a] to-[#8f7138] bg-clip-text pb-1 text-transparent">
              to work with images.
            </span>
          </h1>

          {/* Description */}
          <p className="mx-auto mt-5 max-w-lg text-base leading-7 text-[#656159] dark:text-[#c2c0ba] sm:text-lg lg:mx-0">
            Resize images, remove backgrounds and convert pictures
            into PDF files. Practical tools designed to make
            everyday image editing easier.
          </p>

          <p className="mt-3 text-sm font-medium text-[#898477] dark:text-[#99958b]">
            Simple, fast and accessible directly from your browser.
          </p>

          {/* CTA */}
          <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row lg:justify-start">

            <Link
              href="#tools"
              className="group inline-flex min-h-13 items-center justify-center gap-2 rounded-xl border border-[#c9aa68] bg-gradient-to-r from-[#a98743] via-[#c4a15a] to-[#a98743] px-7 py-3.5 text-sm font-bold text-white shadow-lg shadow-[#b89550]/20 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-[#b89550]/30 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#b89550]"
            >
              Explore Tools

              <ArrowRight
                size={17}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </Link>

            <Link
              href="/background-remover"
              className="inline-flex min-h-13 items-center justify-center rounded-xl border border-[#ded8cb] bg-white px-7 py-3.5 text-sm font-bold text-[#625b4e] shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-[#c4a15a] hover:bg-[#faf7ef] hover:text-[#98783e] hover:shadow-md dark:border-[#49463f] dark:bg-[#252525] dark:text-[#ded8cc] dark:hover:border-[#b89550] dark:hover:bg-[#302d27] dark:hover:text-[#e2c47f]"
            >
              Try Background Remover
            </Link>
          </div>

          {/* Feature list */}
          <div className="mt-7 border-t border-[#e3ddd1] pt-5 dark:border-[#393939]">
            <p className="mb-4 text-[10px] font-bold uppercase tracking-[0.17em] text-[#9a9487] dark:text-[#918a7d]">
              Everything in one place
            </p>

            <div className="flex flex-wrap justify-center gap-x-5 gap-y-3 lg:justify-start">
              {features.map((feature) => (
                <div
                  key={feature}
                  className="inline-flex items-center gap-2 text-xs font-semibold text-[#625f57] dark:text-[#c2c0ba]"
                >
                  <span className="flex h-4 w-4 items-center justify-center rounded-full bg-[#eee5d2] text-[#98783e] dark:bg-[#393329] dark:text-[#e2c47f]">
                    <Check size={10} strokeWidth={3} />
                  </span>

                  {feature}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Product Visual: desktop and large screens only */}
        <div className="relative mx-auto hidden w-full max-w-[590px] lg:ml-auto lg:block">

          {/* Soft image glow */}
          <div
            aria-hidden="true"
            className="absolute inset-[12%] -z-10 rounded-full bg-[#c4a15a]/20 blur-[75px] dark:bg-[#b89550]/10"
          />

          <Image
            src="/realimage-tools-hero-visual.png"
            alt="RealImage Tools showing image resizing, background removal and image to PDF conversion"
            width={700}
            height={700}
            priority
            className="h-auto w-full object-contain drop-shadow-[0_20px_30px_rgba(90,70,35,0.10)]"
          />
        </div>
      </div>
    </section>
  );
}
