
export const metadata = {
  title: "Terms of Service | RealImage Tools",
  description:
    "Read the Terms of Service for using RealImage Tools, including acceptable use, image processing, intellectual property, and service limitations.",
};

export default function TermsOfService() {
  const sectionClass =
    "rounded-2xl border border-[#E8E2D5] bg-white p-6 shadow-[0_4px_18px_rgba(36,34,30,0.035)] sm:p-8 dark:border-[#39352D] dark:bg-[#211F1B]";

  const headingClass =
    "mb-4 text-xl font-bold tracking-tight text-[#24221E] sm:text-2xl dark:text-[#F3EFE6]";

  const paragraphClass =
    "text-[15px] leading-8 text-[#625F58] dark:text-[#C5C0B5]";

  return (
    <main className="min-h-screen bg-[#F8F7F3] px-5 py-14 text-[#625F58] sm:px-8 sm:py-20 dark:bg-[#171717] dark:text-[#C5C0B5]">
      <article className="mx-auto max-w-4xl">

        {/* Page Heading */}
        <header className="relative mb-12 overflow-hidden rounded-3xl border border-[#E8E0D0] bg-white px-7 py-10 shadow-[0_8px_30px_rgba(36,34,30,0.045)] sm:px-10 sm:py-12 dark:border-[#39352D] dark:bg-[#211F1B]">
          <div className="absolute left-0 top-0 h-full w-1.5 bg-[#A78342] dark:bg-[#D4B778]" />

          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#E9DFC9] bg-[#F8F5ED] px-4 py-2 text-xs font-bold tracking-[0.12em] text-[#927039] dark:border-[#55472F] dark:bg-[#30291F] dark:text-[#D4B778]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#A78342] dark:bg-[#D4B778]" />
            REALIMAGE TOOLS
          </div>

          <h1 className="mb-5 text-4xl font-bold tracking-tight text-[#24221E] sm:text-5xl dark:text-[#F3EFE6]">
            Terms of <span className="text-[#A78342] dark:text-[#D4B778]">Service</span>
          </h1>

          <p className="text-sm font-medium text-[#969087] dark:text-[#9C978D]">
            Last updated: December 8, 2026
          </p>

          <div className="my-7 h-px w-full bg-[#EAE5DB] dark:bg-[#39352D]" />

          <p className="text-[15px] leading-8 text-[#625F58] dark:text-[#C5C0B5]">
            Welcome to RealImage Tools. These Terms of Service explain
            the conditions for accessing and using our website and
            online image-processing tools. By using our website, you
            agree to these terms.
          </p>
        </header>

        <div className="space-y-6">

          {/* 1 */}
          <section className={sectionClass}>
            <h2 className={headingClass}>
              <span className="mr-2 text-[#A78342] dark:text-[#D4B778]">01.</span>
              About Our Services
            </h2>

            <p className={paragraphClass}>
              RealImage Tools provides online image utilities,
              including image resizing, background removal, and
              image-to-PDF conversion.
            </p>

            <p className={`${paragraphClass} mt-3`}>
              Our tools are designed to process selected images
              directly in your browser. You do not need to create
              an account to use the available tools.
            </p>
          </section>

          {/* 2 */}
          <section className={sectionClass}>
            <h2 className={headingClass}>
              <span className="mr-2 text-[#A78342] dark:text-[#D4B778]">02.</span>
              Acceptable Use
            </h2>

            <p className={paragraphClass}>
              You agree to use RealImage Tools only for lawful
              purposes. You must not:
            </p>

            <ul className="mt-4 space-y-3">
              {[
                "Use the website for illegal activities.",
                "Upload or process content that violates another person's rights.",
                "Attempt to disrupt, damage, or interfere with the website.",
                "Attempt unauthorized access to our systems or services.",
                "Use automated methods to abuse or overload our services.",
                "Use our website to distribute malicious files or harmful content.",
              ].map((item, index) => (
                <li key={index} className="flex gap-3 text-[15px] leading-7 text-[#625F58] dark:text-[#C5C0B5]">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#A78342] dark:bg-[#D4B778]" />
                  {item}
                </li>
              ))}
            </ul>
          </section>

          {/* 3 */}
          <section className={sectionClass}>
            <h2 className={headingClass}>
              <span className="mr-2 text-[#A78342] dark:text-[#D4B778]">03.</span>
              User Content and Ownership
            </h2>

            <p className={paragraphClass}>
              You retain ownership of the images and other files
              that you select and process using our tools.
            </p>

            <p className={`${paragraphClass} mt-3`}>
              You are responsible for ensuring that you own the
              necessary rights or have permission to use any
              content you process.
            </p>

            <p className={`${paragraphClass} mt-3`}>
              RealImage Tools does not claim ownership of your
              uploaded or processed images.
            </p>
          </section>

          {/* 4 */}
          <section className={sectionClass}>
            <h2 className={headingClass}>
              <span className="mr-2 text-[#A78342] dark:text-[#D4B778]">04.</span>
              Browser-Based Image Processing
            </h2>

            <p className={paragraphClass}>
              Our image tools are designed to process images
              locally in your web browser without sending image
              files to a backend image-processing server.
            </p>

            <p className={`${paragraphClass} mt-3`}>
              Processing performance may depend on your device,
              browser, available memory, file size, and internet
              connection.
            </p>

            <p className={`${paragraphClass} mt-3`}>
              Some website features or third-party services may
              require internet access to load resources or operate.
            </p>

            <p className={`${paragraphClass} mt-3`}>
              You are responsible for keeping copies of important
              original files. We do not provide cloud storage or
              file backup services.
            </p>
          </section>

          {/* 5 */}
          <section className={sectionClass}>
            <h2 className={headingClass}>
              <span className="mr-2 text-[#A78342] dark:text-[#D4B778]">05.</span>
              Free Services and Advertisements
            </h2>

            <p className={paragraphClass}>
              Our website provides free image-processing tools
              and may display advertisements through Google
              AdSense or other advertising providers.
            </p>

            <p className={`${paragraphClass} mt-3`}>
              Advertisements help support the operation and
              maintenance of our website.
            </p>

            <p className={`${paragraphClass} mt-3`}>
              Third-party advertisements and services may be
              subject to their own terms and privacy policies.
            </p>
          </section>

          {/* 6 */}
          <section className={sectionClass}>
            <h2 className={headingClass}>
              <span className="mr-2 text-[#A78342] dark:text-[#D4B778]">06.</span>
              Intellectual Property
            </h2>

            <p className={paragraphClass}>
              The RealImage Tools name, website design, branding,
              original text, and website materials are protected
              by applicable intellectual property laws.
            </p>

            <p className={`${paragraphClass} mt-3`}>
              You may not copy, reproduce, distribute, or
              commercially exploit our website materials without
              appropriate permission, except where permitted by law.
            </p>
          </section>

          {/* 7 */}
          <section className={sectionClass}>
            <h2 className={headingClass}>
              <span className="mr-2 text-[#A78342] dark:text-[#D4B778]">07.</span>
              Service Availability
            </h2>

            <p className={paragraphClass}>
              We aim to keep RealImage Tools available and
              functioning properly. However, we do not guarantee
              uninterrupted or error-free access.
            </p>

            <p className={`${paragraphClass} mt-3`}>
              We may modify, suspend, restrict, or discontinue
              any feature or service at any time.
            </p>
          </section>

          {/* 8 */}
          <section className={sectionClass}>
            <h2 className={headingClass}>
              <span className="mr-2 text-[#A78342] dark:text-[#D4B778]">08.</span>
              Disclaimer
            </h2>

            <p className={paragraphClass}>
              RealImage Tools is provided on an &quot;as is&quot; and
              &quot;as available&quot; basis, to the extent permitted by law.
            </p>

            <p className={`${paragraphClass} mt-3`}>
              We do not guarantee that every image will be
              processed successfully or that the output will
              always meet your expectations.
            </p>

            <p className={`${paragraphClass} mt-3`}>
              You should review processed files before using
              them for important personal, professional, or
              commercial purposes.
            </p>
          </section>

          {/* 9 */}
          <section className={sectionClass}>
            <h2 className={headingClass}>
              <span className="mr-2 text-[#A78342] dark:text-[#D4B778]">09.</span>
              Limitation of Liability
            </h2>

            <p className={paragraphClass}>
              To the extent permitted by applicable law,
              RealImage Tools will not be responsible for
              indirect, incidental, or consequential losses
              arising from the use or inability to use our
              website.
            </p>

            <p className={`${paragraphClass} mt-3`}>
              Nothing in these terms excludes or limits
              liability where such exclusion or limitation
              is prohibited by law.
            </p>
          </section>

          {/* 10 */}
          <section className={sectionClass}>
            <h2 className={headingClass}>
              <span className="mr-2 text-[#A78342] dark:text-[#D4B778]">10.</span>
              Third-Party Services
            </h2>

            <p className={paragraphClass}>
              Our website may use third-party services for
              hosting, security, advertising, and technical
              functionality.
            </p>

            <p className={`${paragraphClass} mt-3`}>
              We are not responsible for the content, policies,
              or availability of third-party websites and services.
            </p>
          </section>

          {/* 11 */}
          <section className={sectionClass}>
            <h2 className={headingClass}>
              <span className="mr-2 text-[#A78342] dark:text-[#D4B778]">11.</span>
              Changes to These Terms
            </h2>

            <p className={paragraphClass}>
              We may update these Terms of Service when our
              services or legal requirements change.
            </p>

            <p className={`${paragraphClass} mt-3`}>
              Updated terms will be published on this page
              with a revised update date.
            </p>
          </section>

          {/* 12 */}
          <section className={sectionClass}>
            <h2 className={headingClass}>
              <span className="mr-2 text-[#A78342] dark:text-[#D4B778]">12.</span>
              Governing Law
            </h2>

            <p className={paragraphClass}>
              These terms are subject to applicable laws.
              Any disputes will be handled by the competent
              courts or authorities as determined under
              applicable law.
            </p>
          </section>

          {/* 13 */}
          <section className="rounded-2xl border border-[#DCCBA9] bg-[#F5F0E5] p-6 shadow-[0_4px_18px_rgba(36,34,30,0.035)] sm:p-8 dark:border-[#55472F] dark:bg-[#29241C]">
            <h2 className={headingClass}>
              <span className="mr-2 text-[#A78342] dark:text-[#D4B778]">13.</span>
              Contact Us
            </h2>

            <p className={paragraphClass}>
              If you have questions about these Terms of
              Service, please contact the website owner
              through the official contact information
              provided on our website.
            </p>

            <p className={`${paragraphClass} mt-4`}>
              Contact email:{" "}
              <a
                href="mailto:anmolpreet.dev@outlook.com"
                className="font-semibold text-[#927039] underline decoration-[#C9B17F] underline-offset-4 transition-colors hover:text-[#70552B] dark:text-[#D4B778] dark:hover:text-[#E6CE9D]"
              >
                anmolpreet.dev@outlook.com
              </a>
            </p>
          </section>

        </div>

        {/* Footer */}
        <footer className="mt-12 border-t border-[#E3DDD1] pt-7 text-center text-sm text-[#969087] dark:border-[#39352D] dark:text-[#969087]">
          <span className="font-medium">© 2026 RealImage Tools.</span>{" "}
          All rights reserved.
        </footer>

      </article>
    </main>
  );
}
