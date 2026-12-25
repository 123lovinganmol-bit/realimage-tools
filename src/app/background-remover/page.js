
"use client";

import { useEffect, useRef, useState } from "react";
import {
  Upload,
  Download,
  Image as ImageIcon,
  Loader2,
  X,
  ShieldCheck,
  Sparkles,
  CheckCircle2,
  ImagePlus,
} from "lucide-react";
import { removeBackground } from "@imgly/background-removal";

const MAX_FILE_SIZE = 20 * 1024 * 1024;
const MAX_DIMENSION = 12000;
const MAX_PIXELS = 40000000;

const ALLOWED_TYPES = [
  "image/jpeg",
  "image/png",
  "image/webp",
];

function getImageDimensions(file) {
  return new Promise((resolve, reject) => {
    const tempUrl = URL.createObjectURL(file);
    const img = new window.Image();

    img.onload = () => {
      const dimensions = {
        width: img.naturalWidth,
        height: img.naturalHeight,
      };

      URL.revokeObjectURL(tempUrl);
      resolve(dimensions);
    };

    img.onerror = () => {
      URL.revokeObjectURL(tempUrl);
      reject(new Error("The selected file is not a valid image."));
    };

    img.src = tempUrl;
  });
}

export default function BackgroundRemover() {
  const [image, setImage] = useState(null);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const imageUrlRef = useRef(null);
  const resultUrlRef = useRef(null);
  const requestIdRef = useRef(0);

  useEffect(() => {
    return () => {
      requestIdRef.current += 1;

      if (imageUrlRef.current) {
        URL.revokeObjectURL(imageUrlRef.current);
      }

      if (resultUrlRef.current) {
        URL.revokeObjectURL(resultUrlRef.current);
      }
    };
  }, []);

  const handleUpload = async (event) => {
    const file = event.target.files?.[0];

    event.target.value = "";

    if (!file) return;

    setError("");

    if (!ALLOWED_TYPES.includes(file.type)) {
      setError("Please upload a JPG, PNG or WebP image.");
      return;
    }

    if (file.size > MAX_FILE_SIZE) {
      setError("File size must be less than 20 MB.");
      return;
    }

    try {
      const { width, height } = await getImageDimensions(file);

      if (width > MAX_DIMENSION || height > MAX_DIMENSION) {
        setError("Image dimensions must not exceed 12,000 pixels.");
        return;
      }

      if (width * height > MAX_PIXELS) {
        setError(
          "Image resolution is too large. Maximum allowed is 40 megapixels."
        );
        return;
      }

      if (imageUrlRef.current) {
        URL.revokeObjectURL(imageUrlRef.current);
      }

      if (resultUrlRef.current) {
        URL.revokeObjectURL(resultUrlRef.current);
      }

      requestIdRef.current += 1;

      const imageUrl = URL.createObjectURL(file);

      imageUrlRef.current = imageUrl;
      resultUrlRef.current = null;

      setImage({
        file,
        url: imageUrl,
        name: file.name,
      });

      setResult(null);
      setLoading(false);
    } catch (err) {
      console.error("Image validation error:", err);
      setError("Unable to read this image. Please try another file.");
    }
  };

  const handleRemoveBackground = async () => {
    if (!image || loading) return;

    const currentRequestId = ++requestIdRef.current;

    setLoading(true);
    setError("");

    try {
      const resultBlob = await removeBackground(image.file, {
        device: "cpu",
        debug: true,
      });

      if (currentRequestId !== requestIdRef.current) {
        return;
      }

      if (!resultBlob || resultBlob.size === 0) {
        throw new Error("The processed image is empty.");
      }

      const resultUrl = URL.createObjectURL(resultBlob);

      resultUrlRef.current = resultUrl;
      setResult(resultUrl);
    } catch (err) {
      console.error("Background removal error:", err);

      if (currentRequestId === requestIdRef.current) {
        setError(
          "Background removal failed. Please try another image or try again later."
        );
      }
    } finally {
      if (currentRequestId === requestIdRef.current) {
        setLoading(false);
      }
    }
  };

  const clearImage = () => {
    requestIdRef.current += 1;

    if (imageUrlRef.current) {
      URL.revokeObjectURL(imageUrlRef.current);
      imageUrlRef.current = null;
    }

    if (resultUrlRef.current) {
      URL.revokeObjectURL(resultUrlRef.current);
      resultUrlRef.current = null;
    }

    setImage(null);
    setResult(null);
    setLoading(false);
    setError("");
  };

  const downloadImage = () => {
    if (!result) return;

    const link = document.createElement("a");
    link.href = result;
    link.download = "realimagetools-background-removed.png";
    link.rel = "noopener";
    document.body.appendChild(link);
    link.click();
    link.remove();
  };

  return (
    <section className="min-h-screen bg-[#F8F7F3] px-4 py-14 transition-colors duration-300 dark:bg-[#171717] sm:px-6 sm:py-20">
      <div className="mx-auto max-w-6xl">

        {/* Heading */}
        <div className="mb-12 text-center">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#D9C8A5]/60 bg-[#F1EBDD] px-4 py-2 text-xs font-semibold uppercase tracking-[0.12em] text-[#927039] dark:border-[#80663B]/40 dark:bg-[#30291D] dark:text-[#D4B778]">
            <Sparkles size={14} />
            RealImage Tools Image Utility
          </div>

          <h1 className="text-3xl font-bold tracking-tight text-[#24221E] sm:text-5xl dark:text-[#F3EFE6]">
            Background{" "}
            <span className="text-[#A78342] dark:text-[#D4B778]">
              Remover
            </span>
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-[#77736B] sm:text-base dark:text-[#B5B0A6]">
            Remove image backgrounds automatically and create clean,
            transparent PNG images in seconds. Simple, precise and secure.
          </p>

          <div className="mx-auto mt-7 h-px w-20 bg-[#B89550]" />
        </div>

        {/* Main Workspace */}
        <div
          className="overflow-hidden rounded-2xl border border-[#E5E0D5] bg-white shadow-[0_18px_60px_rgba(42,35,24,0.06)] transition-colors duration-300 dark:border-[#39352E] dark:bg-[#211F1B] dark:shadow-[0_18px_60px_rgba(0,0,0,0.18)]"
          aria-busy={loading}
        >

          {/* Workspace Header */}
          <div className="flex flex-col gap-4 border-b border-[#EEEAE1] px-6 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-8 dark:border-[#39352E]">
            <div>
              <h2 className="text-lg font-bold text-[#292720] dark:text-[#F3EFE6]">
                Background Removal Workspace
              </h2>
              <p className="mt-1 text-sm text-[#89847A] dark:text-[#A9A397]">
                Upload an image and create a transparent background
              </p>
            </div>

            <div className="flex items-center gap-2 text-xs font-medium text-[#927039] dark:text-[#D4B778]">
              <ShieldCheck size={16} />
              Secure browser-based processing
            </div>
          </div>

          <div className="p-5 sm:p-8">

            {/* Upload Area */}
            {!image ? (
              <label className="group relative flex min-h-[270px] cursor-pointer flex-col items-center justify-center overflow-hidden rounded-xl border-2 border-dashed border-[#D8C9A9] bg-[#FBFAF7] px-5 py-10 text-center transition-all duration-300 hover:border-[#A78342] hover:bg-[#F7F3E9] dark:border-[#665638] dark:bg-[#29251F] dark:hover:bg-[#302B23]">
                <div className="mb-5 flex size-16 items-center justify-center rounded-2xl border border-[#E4D6B9] bg-white text-[#A78342] shadow-sm transition-transform duration-300 group-hover:-translate-y-1 dark:border-[#655436] dark:bg-[#353027] dark:text-[#D4B778]">
                  <Upload size={29} strokeWidth={1.7} />
                </div>

                <span className="text-lg font-bold text-[#292720] dark:text-[#F3EFE6]">
                  Upload your image
                </span>

                <span className="mt-2 max-w-md text-sm leading-6 text-[#89847A] dark:text-[#A9A397]">
                  Click to browse and select an image from your device.
                </span>

                <span className="mt-5 rounded-lg border border-[#E5D9C1] bg-white px-4 py-2 text-xs font-semibold text-[#927039] dark:border-[#665638] dark:bg-[#353027] dark:text-[#D4B778]">
                  JPG · PNG · WebP
                </span>

                <p className="mt-4 text-xs text-[#A19B90] dark:text-[#898276]">
                  Maximum file size: 20 MB
                </p>

                <input
                  type="file"
                  accept="image/jpeg,image/png,image/webp"
                  onChange={handleUpload}
                  className="hidden"
                  aria-label="Upload an image"
                />
              </label>
            ) : (
              <>
                {/* Image Workspace Header */}
                <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <div className="flex size-10 items-center justify-center rounded-xl bg-[#F2EDDF] text-[#927039] dark:bg-[#373024] dark:text-[#D4B778]">
                      <ImageIcon size={19} />
                    </div>

                    <div>
                      <h3 className="font-bold text-[#292720] dark:text-[#F3EFE6]">
                        Image Preview
                      </h3>
                      <p className="mt-0.5 max-w-[220px] truncate text-xs text-[#89847A] dark:text-[#A9A397]">
                        {image.name}
                      </p>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={clearImage}
                    className="inline-flex items-center gap-2 rounded-lg border border-[#E8DFD0] px-3 py-2 text-xs font-semibold text-[#8A8275] transition hover:border-red-200 hover:bg-red-50 hover:text-red-600 focus:outline-none focus:ring-2 focus:ring-red-500 dark:border-[#494238] dark:text-[#B5B0A6] dark:hover:border-red-900 dark:hover:bg-red-950/30 dark:hover:text-red-400"
                  >
                    <X size={14} />
                    Remove image
                  </button>
                </div>

                {/* Preview Panels */}
                <div className="grid gap-5 md:grid-cols-2">

                  {/* Original Image */}
                  <div className="overflow-hidden rounded-xl border border-[#E8E3D9] bg-white dark:border-[#494238] dark:bg-[#292620]">
                    <div className="flex items-center justify-between border-b border-[#EEEAE1] px-4 py-3 dark:border-[#494238]">
                      <p className="text-sm font-bold text-[#39362F] dark:text-[#E5DFD3]">
                        Original Image
                      </p>

                      <span className="rounded-md bg-[#F2F0EB] px-2 py-1 text-[10px] font-semibold uppercase tracking-wide text-[#89847A] dark:bg-[#39352E] dark:text-[#A9A397]">
                        Before
                      </span>
                    </div>

                    <div className="flex min-h-[300px] items-center justify-center bg-[#F5F4F0] p-5 dark:bg-[#211F1B]">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={image.url}
                        alt="Original image"
                        className="max-h-[360px] max-w-full object-contain"
                      />
                    </div>
                  </div>

                  {/* Result Image */}
                  <div className="overflow-hidden rounded-xl border border-[#E8E3D9] bg-white dark:border-[#494238] dark:bg-[#292620]">
                    <div className="flex items-center justify-between border-b border-[#EEEAE1] px-4 py-3 dark:border-[#494238]">
                      <p className="text-sm font-bold text-[#39362F] dark:text-[#E5DFD3]">
                        Background Removed
                      </p>

                      <span className={`rounded-md px-2 py-1 text-[10px] font-semibold uppercase tracking-wide ${
                        result
                          ? "bg-[#F1EBDD] text-[#927039] dark:bg-[#373024] dark:text-[#D4B778]"
                          : "bg-[#F2F0EB] text-[#89847A] dark:bg-[#39352E] dark:text-[#A9A397]"
                      }`}>
                        {result ? "Complete" : "Preview"}
                      </span>
                    </div>

                    <div className="flex min-h-[300px] items-center justify-center bg-[#F5F4F0] p-5 dark:bg-[#211F1B]">
                      <div
                        className="flex min-h-[260px] w-full items-center justify-center rounded-lg p-4"
                        style={{
                          backgroundColor: "#ffffff",
                          backgroundImage:
                            "linear-gradient(45deg, #d1d5db 25%, transparent 25%), linear-gradient(-45deg, #d1d5db 25%, transparent 25%), linear-gradient(45deg, transparent 75%, #d1d5db 75%), linear-gradient(-45deg, transparent 75%, #d1d5db 75%)",
                          backgroundSize: "20px 20px",
                          backgroundPosition:
                            "0 0, 0 10px, 10px -10px, -10px 0px",
                        }}
                      >
                        {result ? (
                          /* eslint-disable-next-line @next/next/no-img-element */
                          <img
                            src={result}
                            alt="Background removed result with transparency"
                            className="max-h-[360px] max-w-full object-contain"
                          />
                        ) : (
                          <div className="px-4 text-center text-[#89847A]">
                            {loading ? (
                              <Loader2
                                size={34}
                                className="mx-auto mb-3 animate-spin text-[#A78342]"
                              />
                            ) : (
                              <ImagePlus
                                size={34}
                                className="mx-auto mb-3 text-[#B0A58E]"
                              />
                            )}

                            <p className="text-sm font-medium">
                              {loading
                                ? "Processing your image..."
                                : "Your result will appear here"}
                            </p>

                            <p className="mt-2 text-xs">
                              Transparent background preview
                            </p>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Processing Status */}
                {loading && (
                  <div className="mt-6 rounded-xl border border-[#E9E0CF] bg-[#F8F5ED] p-5 dark:border-[#51452F] dark:bg-[#2C271E]">
                    <div className="flex items-center gap-3">
                      <Loader2
                        size={20}
                        className="animate-spin text-[#A78342] dark:text-[#D4B778]"
                      />

                      <div>
                        <p className="text-sm font-bold text-[#39362F] dark:text-[#F3EFE6]">
                          Removing image background
                        </p>
                        <p className="mt-1 text-xs text-[#89847A] dark:text-[#B5AD9E]">
                          AI is processing your image. This may take a little while.
                        </p>
                      </div>
                    </div>
                  </div>
                )}

                {/* Result Status */}
                {result && (
                  <div className="mt-6 flex items-center gap-3 rounded-xl border border-[#E9E0CF] bg-[#F8F5ED] p-4 dark:border-[#51452F] dark:bg-[#2C271E]">
                    <CheckCircle2
                      size={20}
                      className="shrink-0 text-[#A78342] dark:text-[#D4B778]"
                    />

                    <div>
                      <p className="text-sm font-bold text-[#39362F] dark:text-[#F3EFE6]">
                        Background successfully removed
                      </p>
                      <p className="mt-1 text-xs text-[#89847A] dark:text-[#B5AD9E]">
                        Your transparent PNG image is ready to download.
                      </p>
                    </div>
                  </div>
                )}

                {/* Actions */}
                <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
                  {!result && (
                    <button
                      type="button"
                      onClick={handleRemoveBackground}
                      disabled={loading}
                      className="flex items-center justify-center gap-2 rounded-xl border border-[#A78342] bg-[#A78342] px-7 py-3.5 text-sm font-bold text-white shadow-[0_6px_18px_rgba(167,131,66,0.20)] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#927039] hover:bg-[#927039] hover:shadow-[0_10px_25px_rgba(167,131,66,0.25)] disabled:cursor-not-allowed disabled:opacity-50 disabled:shadow-none"
                    >
                      {loading ? (
                        <>
                          <Loader2 size={18} className="animate-spin" />
                          Removing Background...
                        </>
                      ) : (
                        <>
                          <Sparkles size={18} />
                          Remove Background
                        </>
                      )}
                    </button>
                  )}

                  {result && (
                    <button
                      type="button"
                      onClick={downloadImage}
                      className="flex items-center justify-center gap-2 rounded-xl border border-[#A78342] bg-[#A78342] px-7 py-3.5 text-sm font-bold text-white shadow-[0_6px_18px_rgba(167,131,66,0.20)] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#927039] hover:bg-[#927039] hover:shadow-[0_10px_25px_rgba(167,131,66,0.25)]"
                    >
                      <Download size={18} />
                      Download Transparent PNG
                    </button>
                  )}
                </div>
              </>
            )}

            {/* Error */}
            {error && (
              <p
                className="mt-5 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-center text-sm text-red-700 dark:border-red-900/50 dark:bg-red-950/30 dark:text-red-400"
                role="alert"
              >
                {error}
              </p>
            )}

            {/* Privacy Information */}
            <div className="mt-7 flex flex-col items-center justify-center gap-2 border-t border-[#EEEAE1] pt-6 text-center dark:border-[#39352E] sm:flex-row sm:gap-3">
              <ShieldCheck
                size={17}
                className="shrink-0 text-[#A78342] dark:text-[#D4B778]"
              />

              <p className="text-xs leading-6 text-[#89847A] dark:text-[#A9A397]">
                Your image is processed in your browser. AI model files may
                need to download the first time you use this tool.
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Information */}
        <div className="mt-8 grid gap-4 sm:grid-cols-3">
          {[
            {
              icon: Sparkles,
              title: "AI Background Removal",
              description:
                "Automatically identify and remove image backgrounds.",
            },
            {
              icon: ImageIcon,
              title: "Transparent PNG",
              description:
                "Download your processed image with a transparent background.",
            },
            {
              icon: ShieldCheck,
              title: "Private Processing",
              description:
                "Your images are processed locally in your browser.",
            },
          ].map((item) => (
            <div
              key={item.title}
              className="rounded-xl border border-[#E8E3D9] bg-white/80 p-5 dark:border-[#39352E] dark:bg-[#211F1B]"
            >
              <item.icon
                size={21}
                className="mb-3 text-[#A78342] dark:text-[#D4B778]"
              />

              <h3 className="text-sm font-bold text-[#39362F] dark:text-[#F3EFE6]">
                {item.title}
              </h3>

              <p className="mt-2 text-xs leading-6 text-[#89847A] dark:text-[#A9A397]">
                {item.description}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
