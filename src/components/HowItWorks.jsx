
import { Upload, Settings2, Download, ArrowDown, Check } from "lucide-react";

const steps = [
  {
    number: "01",
    title: "Upload Your Image",
    description:
      "Choose a JPG, PNG, or WebP image from your device and upload it to your selected online image tool.",
    icon: Upload,
    detail: "Choose from your device",
    accent: "gold",
  },
  {
    number: "02",
    title: "Process Your Image",
    description:
      "Resize your image, remove its background, or convert images into a PDF using the selected tool.",
    icon: Settings2,
    detail: "Make the changes you need",
    accent: "silver",
  },
  {
    number: "03",
    title: "Download Your Result",
    description:
      "Once processing is complete, download your resized image, transparent PNG, or PDF file directly to your device.",
    icon: Download,
    detail: "Your file is ready",
    accent: "gold",
  },
];

export default function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="relative isolate overflow-hidden bg-[#f8f7f3] py-20 sm:py-24 lg:py-28 dark:bg-[#171717]"
    >
      {/* Background details */}
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute -left-32 top-20 h-80 w-80 rounded-full bg-[#c4a15a]/[0.07] blur-[100px]" />
        <div className="absolute -right-32 bottom-0 h-96 w-96 rounded-full bg-[#a8adb4]/[0.09] blur-[110px]" />

        <div
          className="absolute inset-0 opacity-[0.025] dark:opacity-[0.045]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(184,149,80,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(184,149,80,0.5) 1px, transparent 1px)",
            backgroundSize: "46px 46px",
            maskImage:
              "linear-gradient(to bottom, transparent, black 25%, black 75%, transparent)",
          }}
        />
      </div>

      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Section heading */}
        <div className="mx-auto mb-16 max-w-3xl text-center sm:mb-20">
          <div className="mb-6 inline-flex items-center gap-3 rounded-full border border-[#b89550]/30 bg-white/75 px-5 py-2.5 shadow-[0_5px_20px_rgba(80,65,35,0.05)] backdrop-blur-sm dark:border-[#b89550]/30 dark:bg-[#242424]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#b89550]" />
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#92723b] dark:text-[#d2b878]">
              Simple Process
            </span>
            <span className="h-1.5 w-1.5 rounded-full bg-[#a8adb4]" />
          </div>

          <h2 className="text-3xl font-extrabold leading-tight tracking-tight text-[#202020] sm:text-4xl lg:text-5xl dark:text-[#f5f3ed]">
            How It{" "}
            <span className="bg-gradient-to-r from-[#92723b] via-[#c4a15a] to-[#a8adb4] bg-clip-text text-transparent">
              Works
            </span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-[#626262] sm:text-lg dark:text-[#b9b7b0]">
            Get your image work done in three simple steps. No complicated
            process, just the tools you need and results you can download.
          </p>

          <div className="mx-auto mt-8 flex items-center justify-center gap-2">
            <span className="h-px w-12 bg-gradient-to-r from-transparent to-[#b89550]" />
            <span className="h-1.5 w-1.5 rotate-45 border border-[#b89550]" />
            <span className="h-px w-12 bg-gradient-to-l from-transparent to-[#b89550]" />
          </div>
        </div>

        {/* Steps */}
        <div className="relative grid gap-7 md:grid-cols-3 md:gap-6 lg:gap-8">
          {/* Connecting line on desktop */}
          <div className="pointer-events-none absolute left-[17%] right-[17%] top-[61px] hidden h-px bg-gradient-to-r from-[#b89550]/20 via-[#a8adb4]/70 to-[#b89550]/20 md:block" />

          {steps.map((step, index) => {
            const Icon = step.icon;
            const isGold = step.accent === "gold";

            return (
              <article
                key={step.number}
                className="group relative flex flex-col rounded-[26px] border border-[#ded8ca] bg-white/85 p-6 shadow-[0_12px_40px_rgba(55,45,25,0.055)] backdrop-blur-sm transition-all duration-300 hover:-translate-y-2 hover:border-[#b89550]/50 hover:shadow-[0_22px_55px_rgba(120,91,38,0.12)] sm:p-8 dark:border-[#3b3933] dark:bg-[#222222]/90 dark:shadow-[0_12px_40px_rgba(0,0,0,0.18)] dark:hover:border-[#b89550]/50"
              >
                {/* Top row */}
                <div className="relative z-10 mb-9 flex items-center justify-between">
                  <div
                    className={`flex h-[66px] w-[66px] items-center justify-center rounded-2xl border shadow-[0_7px_20px_rgba(80,65,35,0.08)] transition-transform duration-300 group-hover:scale-105 ${
                      isGold
                        ? "border-[#b89550]/35 bg-gradient-to-br from-[#f8f1df] via-[#eee1c4] to-[#d9c18d] text-[#80602d] dark:from-[#59482b] dark:via-[#443921] dark:to-[#332d22] dark:text-[#e4d2a5]"
                        : "border-[#a8adb4]/50 bg-gradient-to-br from-[#f2f3f4] via-[#e3e5e7] to-[#c9cdd1] text-[#59616b] dark:from-[#41464c] dark:via-[#34383d] dark:to-[#292d31] dark:text-[#d2d6dc]"
                    }`}
                  >
                    <Icon size={27} strokeWidth={1.8} />
                  </div>

                  <span className="text-5xl font-black tracking-tighter text-[#e9e4d9] transition-colors duration-300 group-hover:text-[#c4a15a]/40 dark:text-[#35332e] dark:group-hover:text-[#b89550]/40">
                    {step.number}
                  </span>
                </div>

                {/* Step title */}
                <div className="mb-4">
                  <div className="mb-2 flex items-center gap-2">
                    <span
                      className={`h-1 w-7 rounded-full ${
                        isGold ? "bg-[#b89550]" : "bg-[#a8adb4]"
                      }`}
                    />
                    <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#8b806b] dark:text-[#aaa398]">
                      Step {index + 1}
                    </span>
                  </div>

                  <h3 className="text-xl font-extrabold tracking-tight text-[#242424] sm:text-2xl dark:text-[#f2f0e9]">
                    {step.title}
                  </h3>
                </div>

                <p className="min-h-[84px] text-sm leading-7 text-[#686868] sm:text-[15px] dark:text-[#b8b6af]">
                  {step.description}
                </p>

                {/* Bottom detail */}
                <div className="mt-7 flex items-center gap-3 border-t border-[#e9e5dc] pt-5 dark:border-[#3b3933]">
                  <span
                    className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full ${
                      isGold
                        ? "bg-[#b89550]/15 text-[#9b783b]"
                        : "bg-[#a8adb4]/20 text-[#747d88]"
                    }`}
                  >
                    <Check size={14} strokeWidth={2.5} />
                  </span>
                  <span className="text-xs font-semibold tracking-wide text-[#777064] dark:text-[#c0bcb2]">
                    {step.detail}
                  </span>
                  <span className="ml-auto h-px w-8 bg-gradient-to-r from-[#b89550]/60 to-transparent" />
                </div>

                {/* Mobile connector */}
                {index !== steps.length - 1 && (
                  <div className="absolute -bottom-7 left-1/2 flex h-7 -translate-x-1/2 items-center justify-center md:hidden">
                    <ArrowDown
                      size={17}
                      className="text-[#b89550]/70"
                      strokeWidth={1.8}
                    />
                  </div>
                )}
              </article>
            );
          })}
        </div>

        {/* Bottom statement */}
        <div className="mt-14 flex flex-col items-center justify-center gap-3 text-center sm:mt-16 sm:flex-row sm:gap-4">
          <span className="h-px w-10 bg-gradient-to-r from-transparent to-[#b89550]/60" />
          <p className="text-xs font-bold uppercase tracking-[0.17em] text-[#8a806e] dark:text-[#aaa398]">
            Three steps. One simple experience.
          </p>
          <span className="h-px w-10 bg-gradient-to-l from-transparent to-[#b89550]/60" />
        </div>
      </div>
    </section>
  );
}
