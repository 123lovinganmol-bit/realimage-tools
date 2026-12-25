
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ThemeProvider from "@/components/ThemeProvider";

export const metadata = {
  title: {
    default: "RealImage Tools - Free Online Image Tools",
    template: "%s | RealImage Tools",
  },

  description:
    "Use RealImage Tools for free online image editing. Resize JPG, PNG, and WebP images, remove backgrounds with AI, and convert images into PDF files.",

  applicationName: "RealImage Tools",

  keywords: [
    "RealImage Tools",
    "free online image tools",
    "free image resizer",
    "AI background remover",
    "image to PDF converter",
    "online photo editing tools",
    "resize image online",
    "remove image background",
    "convert JPG to PDF",
    "convert PNG to PDF",
  ],

  category: "technology",

  openGraph: {
    title: "RealImage Tools - Free Online Image Tools",
    description:
      "Resize images, remove backgrounds with AI, and convert images into PDF files using free online tools.",
    siteName: "RealImage Tools",
    locale: "en_IN",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "RealImage Tools - Free Online Image Tools",
    description:
      "Resize images, remove backgrounds, and convert images into PDF files with free online tools.",
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="min-h-screen bg-white text-gray-900 antialiased transition-colors duration-300 dark:bg-gray-950 dark:text-gray-100">
        <ThemeProvider>
          <Navbar />

          <main>{children}</main>

          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
