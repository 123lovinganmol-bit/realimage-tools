
export const metadata = {
  title: "Contact Us | RealImage Tools",
  description:
    "Contact RealImage Tools for support, feedback, business inquiries, and advertising-related questions.",
};

export default function ContactPage() {
  const cardClass =
    "group rounded-2xl border border-[#E8E2D5] bg-white p-7 shadow-[0_5px_20px_rgba(36,34,30,0.035)] transition-all duration-300 hover:-translate-y-1 hover:border-[#C9B17F] hover:shadow-[0_12px_30px_rgba(36,34,30,0.07)] dark:border-[#39352D] dark:bg-[#211F1B] dark:hover:border-[#80683D]";

  const headingClass =
    "mb-3 text-xl font-bold tracking-tight text-[#24221E] dark:text-[#F3EFE6]";

  const descriptionClass =
    "mb-6 text-sm leading-7 text-[#777269] dark:text-[#BDB7AB]";

  const linkClass =
    "inline-flex items-center gap-2 text-sm font-bold text-[#927039] transition-colors duration-200 hover:text-[#70552B] dark:text-[#D4B778] dark:hover:text-[#E6CE9D]";

  return (
    <main className="min-h-screen bg-[#F8F7F3] px-5 py-16 text-[#625F58] sm:px-8 sm:py-20 dark:bg-[#171717] dark:text-[#C5C0B5]">
      <div className="mx-auto max-w-5xl">

        {/* Heading */}
        <header className="mb-14 text-center">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#E9DFC9] bg-[#F5F0E5] px-5 py-2 text-xs font-bold uppercase tracking-[0.16em] text-[#927039] dark:border-[#55472F] dark:bg-[#30291F] dark:text-[#D4B778]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#A78342] dark:bg-[#D4B778]" />
            Get in Touch
          </div>

          <h1 className="mb-5 text-4xl font-bold tracking-tight text-[#24221E] sm:text-5xl dark:text-[#F3EFE6]">
            Contact <span className="text-[#A78342] dark:text-[#D4B778]">Us</span>
          </h1>

          <div className="mx-auto mb-6 h-1 w-16 rounded-full bg-[#B89550] dark:bg-[#D4B778]" />

          <p className="mx-auto max-w-2xl text-base leading-8 text-[#777269] dark:text-[#AAA499]">
            Have a question, suggestion, or need help with one of our
            image tools? We would love to hear from you.
          </p>
        </header>

        {/* Contact Cards */}
        <div className="grid gap-6 sm:grid-cols-2">

          {/* General Support */}
          <section className={cardClass}>
            <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-xl border border-[#E9DFC9] bg-[#F5F0E5] text-[#927039] dark:border-[#55472F] dark:bg-[#30291F] dark:text-[#D4B778]">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.7"
                className="h-6 w-6"
              >
                <path d="M4 5h16v14H4z" />
                <path d="m4 7 8 6 8-6" />
              </svg>
            </div>

            <h2 className={headingClass}>General Support</h2>

            <p className={descriptionClass}>
              Need help using our image resizer, background remover,
              or image-to-PDF converter? Contact us for assistance.
            </p>

            <a
              href="mailto:anmolpreet.dev@outlook.com?subject=RealImage%20Tools%20Support"
              className={linkClass}
            >
              Email Support <span>→</span>
            </a>
          </section>

          {/* Feedback */}
          <section className={cardClass}>
            <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-xl border border-[#E9DFC9] bg-[#F5F0E5] text-[#927039] dark:border-[#55472F] dark:bg-[#30291F] dark:text-[#D4B778]">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.7"
                className="h-6 w-6"
              >
                <path d="M12 20h9" />
                <path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L8 18l-4 1 1-4Z" />
              </svg>
            </div>

            <h2 className={headingClass}>Feedback & Suggestions</h2>

            <p className={descriptionClass}>
              Have an idea for a new tool or an improvement?
              Share your feedback to help us make RealImage Tools better.
            </p>

            <a
              href="mailto:anmolpreet.dev@outlook.com?subject=RealImage%20Tools%20Feedback"
              className={linkClass}
            >
              Send Feedback <span>→</span>
            </a>
          </section>

          {/* Business */}
          <section className={cardClass}>
            <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-xl border border-[#E9DFC9] bg-[#F5F0E5] text-[#927039] dark:border-[#55472F] dark:bg-[#30291F] dark:text-[#D4B778]">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.7"
                className="h-6 w-6"
              >
                <rect x="3" y="7" width="18" height="14" rx="2" />
                <path d="M8 7V4h8v3M3 12h18M10 12v2h4v-2" />
              </svg>
            </div>

            <h2 className={headingClass}>Business Inquiries</h2>

            <p className={descriptionClass}>
              For partnerships, collaborations, and other business-related
              questions, please contact us.
            </p>

            <a
              href="mailto:anmolpreet.dev@outlook.com?subject=RealImage%20Tools%20Business%20Inquiry"
              className={linkClass}
            >
              Business Contact <span>→</span>
            </a>
          </section>

          {/* Advertising */}
          <section className={cardClass}>
            <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-xl border border-[#E9DFC9] bg-[#F5F0E5] text-[#927039] dark:border-[#55472F] dark:bg-[#30291F] dark:text-[#D4B778]">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.7"
                className="h-6 w-6"
              >
                <path d="M3 10v4h4l10 5V5L7 10H3Z" />
                <path d="m7 14 2 6h4l-2-5M21 9v6" />
              </svg>
            </div>

            <h2 className={headingClass}>Advertising Inquiries</h2>

            <p className={descriptionClass}>
              For questions related to advertising displayed on
              RealImage Tools, please get in touch.
            </p>

            <a
              href="mailto:anmolpreet.dev@outlook.com?subject=RealImage%20Tools%20Advertising"
              className={linkClass}
            >
              Advertising Contact <span>→</span>
            </a>
          </section>

        </div>

        {/* Additional Information */}
        <section className="relative mt-12 overflow-hidden rounded-2xl border border-[#DCCBA9] bg-[#F5F0E5] p-7 shadow-[0_5px_20px_rgba(36,34,30,0.035)] sm:p-9 dark:border-[#55472F] dark:bg-[#29241C]">
          <div className="absolute right-0 top-0 h-32 w-32 rounded-full border-[20px] border-[#E9DFC9]/50 dark:border-[#55472F]/30" />

          <div className="relative">
            <div className="mb-5 flex items-center gap-3">
              <div className="h-8 w-1 rounded-full bg-[#A78342] dark:bg-[#D4B778]" />

              <h2 className="text-xl font-bold tracking-tight text-[#24221E] dark:text-[#F3EFE6]">
                How Can We Help?
              </h2>
            </div>

            <p className="text-sm leading-7 text-[#777269] dark:text-[#BDB7AB]">
              When contacting us, please include a clear description
              of your question or issue. For technical problems,
              mentioning which tool you were using and your browser
              can help us understand the issue.
            </p>

            <p className="mt-4 text-sm leading-7 text-[#777269] dark:text-[#BDB7AB]">
              Please do not email sensitive personal information or
              private images unless absolutely necessary.
            </p>
          </div>
        </section>

        {/* Footer Accent */}
        <div className="mt-14 flex items-center justify-center gap-3">
          <div className="h-px w-12 bg-[#DCCBA9] dark:bg-[#55472F]" />
          <div className="h-2 w-2 rotate-45 border border-[#A78342] dark:border-[#D4B778]" />
          <div className="h-px w-12 bg-[#DCCBA9] dark:bg-[#55472F]" />
        </div>

      </div>
    </main>
  );
}
