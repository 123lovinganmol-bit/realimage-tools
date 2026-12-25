
"use client";

import { useEffect, useRef, useState } from "react";
import { jsPDF } from "jspdf";
import {
  Upload,
  Download,
  X,
  Loader2,
  FileImage,
  FileText,
  Images,
  Trash2,
  ShieldCheck,
  Settings2,
  CheckCircle2,
} from "lucide-react";

const ALLOWED_TYPES = [
  "image/jpeg",
  "image/png",
  "image/webp",
];

const MAX_FILE_SIZE = 15 * 1024 * 1024;
const MAX_TOTAL_SIZE = 60 * 1024 * 1024;
const MAX_FILES = 20;
const MAX_DIMENSION = 12000;
const MAX_PIXELS = 40000000;

const MARGIN = 10;
const PDF_IMAGE_QUALITY = 0.88;
const PDF_DPI = 200;

function validateImage(file) {
  return new Promise((resolve, reject) => {
    const tempUrl = URL.createObjectURL(file);
    const img = new window.Image();

    img.onload = () => {
      const width = img.naturalWidth;
      const height = img.naturalHeight;

      URL.revokeObjectURL(tempUrl);

      if (
        width > MAX_DIMENSION ||
        height > MAX_DIMENSION ||
        width * height > MAX_PIXELS
      ) {
        reject(
          new Error(
            `${file.name} has dimensions that are too large. Maximum allowed is 40 megapixels and 12,000 pixels per side.`
          )
        );
        return;
      }

      resolve({ width, height });
    };

    img.onerror = () => {
      URL.revokeObjectURL(tempUrl);
      reject(new Error(`${file.name} is not a valid image.`));
    };

    img.src = tempUrl;
  });
}

function loadImage(src) {
  return new Promise((resolve, reject) => {
    const image = new window.Image();

    image.onload = () => resolve(image);
    image.onerror = () => reject(new Error("Could not load an image."));

    image.src = src;
  });
}

export default function ImageToPDF() {
  const [images, setImages] = useState([]);
  const [pageSize, setPageSize] = useState("a4");
  const [orientation, setOrientation] = useState("portrait");
  const [loading, setLoading] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");

  const imageUrlsRef = useRef(new Set());
  const mountedRef = useRef(true);

  useEffect(() => {
    mountedRef.current = true;

    const imageUrls = imageUrlsRef.current;

    return () => {
      mountedRef.current = false;

      imageUrls.forEach((url) => {
        URL.revokeObjectURL(url);
      });

      imageUrls.clear();
    };
  }, []);

  const handleUpload = async (event) => {
    const files = Array.from(event.target.files || []);

    event.target.value = "";

    if (!files.length || uploading || loading) return;

    setUploading(true);
    setError("");

    const newImages = [];
    const errors = [];

    try {
      let totalSize = images.reduce(
        (total, image) => total + image.size,
        0
      );

      const remainingSlots = MAX_FILES - images.length;

      if (remainingSlots <= 0) {
        setError(`You can upload a maximum of ${MAX_FILES} images.`);
        return;
      }

      for (const file of files) {
        if (newImages.length >= remainingSlots) {
          errors.push(`Only ${MAX_FILES} images are allowed.`);
          break;
        }

        if (!ALLOWED_TYPES.includes(file.type)) {
          errors.push(`${file.name}: Unsupported file type.`);
          continue;
        }

        if (file.size > MAX_FILE_SIZE) {
          errors.push(`${file.name}: File exceeds 15 MB.`);
          continue;
        }

        if (totalSize + file.size > MAX_TOTAL_SIZE) {
          errors.push("Total image size cannot exceed 60 MB.");
          break;
        }

        try {
          const { width, height } = await validateImage(file);

          if (!mountedRef.current) return;

          const url = URL.createObjectURL(file);

          imageUrlsRef.current.add(url);

          newImages.push({
            id: `${Date.now()}-${Math.random()}`,
            file,
            name: file.name,
            url,
            width,
            height,
            size: file.size,
          });

          totalSize += file.size;
        } catch (err) {
          errors.push(err.message);
        }
      }

      if (!mountedRef.current) return;

      if (newImages.length > 0) {
        setImages((previous) => [...previous, ...newImages]);
      }

      if (errors.length > 0) {
        setError(errors.slice(0, 3).join(" "));
      } else {
        setError("");
      }
    } catch (err) {
      console.error("Upload error:", err);

      if (mountedRef.current) {
        setError("Unable to process the selected images.");
      }
    } finally {
      if (mountedRef.current) {
        setUploading(false);
      }
    }
  };

  const removeImage = (id) => {
    const selectedImage = images.find((image) => image.id === id);

    if (selectedImage) {
      URL.revokeObjectURL(selectedImage.url);
      imageUrlsRef.current.delete(selectedImage.url);
    }

    setImages((previous) =>
      previous.filter((image) => image.id !== id)
    );

    setError("");
  };

  const clearImages = () => {
    images.forEach((image) => {
      URL.revokeObjectURL(image.url);
      imageUrlsRef.current.delete(image.url);
    });

    setImages([]);
    setError("");
  };

  const createPDF = async () => {
    if (images.length === 0 || loading || uploading) return;

    setLoading(true);
    setError("");

    try {
      const pdf = new jsPDF({
        orientation,
        unit: "mm",
        format: pageSize,
        compress: true,
      });

      const pageWidth = pdf.internal.pageSize.getWidth();
      const pageHeight = pdf.internal.pageSize.getHeight();

      const availableWidth = pageWidth - MARGIN * 2;
      const availableHeight = pageHeight - MARGIN * 2;

      const maxCanvasWidth = Math.round(
        (availableWidth / 25.4) * PDF_DPI
      );

      const maxCanvasHeight = Math.round(
        (availableHeight / 25.4) * PDF_DPI
      );

      const selectedImages = [...images];

      for (let index = 0; index < selectedImages.length; index++) {
        const selectedImage = selectedImages[index];

        const image = await loadImage(selectedImage.url);

        const originalWidth = image.naturalWidth;
        const originalHeight = image.naturalHeight;

        const scale = Math.min(
          1,
          maxCanvasWidth / originalWidth,
          maxCanvasHeight / originalHeight
        );

        const canvas = document.createElement("canvas");

        canvas.width = Math.max(
          1,
          Math.round(originalWidth * scale)
        );

        canvas.height = Math.max(
          1,
          Math.round(originalHeight * scale)
        );

        const context = canvas.getContext("2d");

        if (!context) {
          throw new Error("Could not process an image.");
        }

        context.fillStyle = "#ffffff";
        context.fillRect(0, 0, canvas.width, canvas.height);

        context.drawImage(
          image,
          0,
          0,
          canvas.width,
          canvas.height
        );

        const imageData = canvas.toDataURL(
          "image/jpeg",
          PDF_IMAGE_QUALITY
        );

        const ratio = Math.min(
          availableWidth / canvas.width,
          availableHeight / canvas.height
        );

        const width = canvas.width * ratio;
        const height = canvas.height * ratio;

        const x = (pageWidth - width) / 2;
        const y = (pageHeight - height) / 2;

        if (index > 0) {
          pdf.addPage(pageSize, orientation);
        }

        pdf.addImage(
          imageData,
          "JPEG",
          x,
          y,
          width,
          height,
          undefined,
          "FAST"
        );

        canvas.width = 0;
        canvas.height = 0;
      }

      pdf.save("realimage-tools-images.pdf");
    } catch (err) {
      console.error("PDF creation error:", err);
      setError(
        "PDF creation failed. Please try fewer or smaller images."
      );
    } finally {
      if (mountedRef.current) {
        setLoading(false);
      }
    }
  };

  const totalSize = images.reduce(
    (total, image) => total + image.size,
    0
  );

  const formatBytes = (bytes) => {
    if (bytes < 1024 * 1024) {
      return `${(bytes / 1024).toFixed(1)} KB`;
    }

    return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
  };

  return (
    <section className="min-h-screen bg-[#F8F7F3] px-4 py-14 transition-colors duration-300 dark:bg-[#171717] sm:px-6 sm:py-20">
      <div className="mx-auto max-w-6xl">

        {/* Heading */}
        <div className="mb-12 text-center">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#D9C8A5]/60 bg-[#F1EBDD] px-4 py-2 text-xs font-semibold uppercase tracking-[0.12em] text-[#927039] dark:border-[#80663B]/40 dark:bg-[#30291D] dark:text-[#D4B778]">
            <FileImage size={14} />
            RealImage Tools Image Utility
          </div>

          <h1 className="text-3xl font-bold tracking-tight text-[#24221E] sm:text-5xl dark:text-[#F3EFE6]">
            Image to PDF{" "}
            <span className="text-[#A78342] dark:text-[#D4B778]">
              Converter
            </span>
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-[#77736B] sm:text-base dark:text-[#B5B0A6]">
            Convert your images into a professional PDF document.
            Upload multiple images, customize your page settings,
            and download everything in one PDF file.
          </p>

          <div className="mx-auto mt-7 h-px w-20 bg-[#B89550]" />
        </div>

        {/* Main Workspace */}
        <div
          className="overflow-hidden rounded-2xl border border-[#E5E0D5] bg-white shadow-[0_18px_60px_rgba(42,35,24,0.06)] transition-colors duration-300 dark:border-[#39352E] dark:bg-[#211F1B] dark:shadow-[0_18px_60px_rgba(0,0,0,0.18)]"
          aria-busy={loading || uploading}
        >

          {/* Workspace Header */}
          <div className="flex flex-col gap-4 border-b border-[#EEEAE1] px-6 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-8 dark:border-[#39352E]">
            <div>
              <h2 className="text-lg font-bold text-[#292720] dark:text-[#F3EFE6]">
                PDF Workspace
              </h2>
              <p className="mt-1 text-sm text-[#89847A] dark:text-[#A9A397]">
                Prepare and organize your images
              </p>
            </div>

            <div className="flex items-center gap-2 text-xs font-medium text-[#927039] dark:text-[#D4B778]">
              <ShieldCheck size={16} />
              Secure browser-based processing
            </div>
          </div>

          <div className="p-5 sm:p-8">

            {/* Upload Area */}
            <label
              className={`group relative flex min-h-[230px] flex-col items-center justify-center overflow-hidden rounded-xl border-2 border-dashed border-[#D8C9A9] bg-[#FBFAF7] px-5 py-10 text-center transition-all duration-300 dark:border-[#665638] dark:bg-[#29251F] ${
                uploading || loading
                  ? "cursor-not-allowed opacity-60"
                  : "cursor-pointer hover:border-[#A78342] hover:bg-[#F7F3E9] dark:hover:bg-[#302B23]"
              }`}
            >
              <div className="mb-5 flex size-16 items-center justify-center rounded-2xl border border-[#E4D6B9] bg-white text-[#A78342] shadow-sm transition-transform duration-300 group-hover:-translate-y-1 dark:border-[#655436] dark:bg-[#353027] dark:text-[#D4B778]">
                {uploading ? (
                  <Loader2 size={29} className="animate-spin" />
                ) : (
                  <Upload size={29} strokeWidth={1.7} />
                )}
              </div>

              <span className="text-lg font-bold text-[#292720] dark:text-[#F3EFE6]">
                {uploading
                  ? "Validating images..."
                  : "Upload your images"}
              </span>

              <span className="mt-2 max-w-md text-sm leading-6 text-[#89847A] dark:text-[#A9A397]">
                Drag your files here or click to browse your device.
              </span>

              <span className="mt-5 rounded-lg border border-[#E5D9C1] bg-white px-4 py-2 text-xs font-semibold text-[#927039] dark:border-[#665638] dark:bg-[#353027] dark:text-[#D4B778]">
                JPG · PNG · WebP
              </span>

              <p className="mt-4 text-xs text-[#A19B90] dark:text-[#898276]">
                Maximum total upload size: 60 MB
              </p>

              <input
                type="file"
                accept="image/jpeg,image/png,image/webp"
                multiple
                onChange={handleUpload}
                disabled={uploading || loading}
                className="hidden"
                aria-label="Upload multiple images"
              />
            </label>

            {/* Selected Images */}
            {images.length > 0 && (
              <div className="mt-10">

                <div className="mb-5 flex flex-wrap items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <div className="flex size-10 items-center justify-center rounded-xl bg-[#F2EDDF] text-[#927039] dark:bg-[#373024] dark:text-[#D4B778]">
                      <Images size={19} />
                    </div>

                    <div>
                      <h3 className="font-bold text-[#292720] dark:text-[#F3EFE6]">
                        Selected Images
                      </h3>
                      <p className="mt-0.5 text-xs text-[#89847A] dark:text-[#A9A397]">
                        {images.length} of {MAX_FILES} images added
                      </p>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={clearImages}
                    disabled={loading || uploading}
                    className="inline-flex items-center gap-2 rounded-lg border border-[#E8DFD0] px-3 py-2 text-xs font-semibold text-[#8A8275] transition hover:border-red-200 hover:bg-red-50 hover:text-red-600 disabled:cursor-not-allowed disabled:opacity-50 dark:border-[#494238] dark:text-[#B5B0A6] dark:hover:border-red-900 dark:hover:bg-red-950/30 dark:hover:text-red-400"
                  >
                    <Trash2 size={14} />
                    Clear all
                  </button>
                </div>

                {/* Image Statistics */}
                <div className="mb-5 grid grid-cols-2 gap-3 sm:grid-cols-3">
                  <div className="rounded-xl border border-[#EEE8DB] bg-[#FAF9F6] p-4 dark:border-[#39352E] dark:bg-[#292620]">
                    <p className="text-xs text-[#89847A] dark:text-[#A9A397]">
                      Total Images
                    </p>
                    <p className="mt-2 text-xl font-bold text-[#292720] dark:text-[#F3EFE6]">
                      {images.length}
                    </p>
                  </div>

                  <div className="rounded-xl border border-[#EEE8DB] bg-[#FAF9F6] p-4 dark:border-[#39352E] dark:bg-[#292620]">
                    <p className="text-xs text-[#89847A] dark:text-[#A9A397]">
                      Total File Size
                    </p>
                    <p className="mt-2 text-xl font-bold text-[#292720] dark:text-[#F3EFE6]">
                      {formatBytes(totalSize)}
                    </p>
                  </div>

                  <div className="col-span-2 rounded-xl border border-[#EEE8DB] bg-[#FAF9F6] p-4 sm:col-span-1 dark:border-[#39352E] dark:bg-[#292620]">
                    <p className="text-xs text-[#89847A] dark:text-[#A9A397]">
                      Remaining Space
                    </p>
                    <p className="mt-2 text-xl font-bold text-[#927039] dark:text-[#D4B778]">
                      {formatBytes(MAX_TOTAL_SIZE - totalSize)}
                    </p>
                  </div>
                </div>

                {/* Image Gallery */}
                <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
                  {images.map((image, index) => (
                    <div
                      key={image.id}
                      className="group relative overflow-hidden rounded-xl border border-[#E8E3D9] bg-white p-2 transition-all duration-300 hover:-translate-y-1 hover:border-[#C8B184] hover:shadow-[0_8px_24px_rgba(42,35,24,0.08)] dark:border-[#494238] dark:bg-[#292620] dark:hover:border-[#80663B]"
                    >
                      <div className="relative flex h-36 items-center justify-center overflow-hidden rounded-lg bg-[#F5F4F0] dark:bg-[#211F1B]">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={image.url}
                          alt={image.name}
                          className="max-h-full max-w-full object-contain"
                        />

                        <span className="absolute left-2 top-2 rounded-md border border-white/70 bg-white/90 px-2 py-1 text-[10px] font-bold text-[#927039] shadow-sm dark:border-[#665638] dark:bg-[#29251F]/90 dark:text-[#D4B778]">
                          PAGE {index + 1}
                        </span>
                      </div>

                      <div className="px-1 pb-1 pt-3">
                        <p
                          className="truncate text-xs font-semibold text-[#39362F] dark:text-[#E5DFD3]"
                          title={image.name}
                        >
                          {image.name}
                        </p>

                        <div className="mt-1.5 flex items-center justify-between gap-2">
                          <span className="text-[10px] text-[#999286] dark:text-[#A9A397]">
                            {formatBytes(image.size)}
                          </span>

                          <span className="text-[10px] text-[#999286] dark:text-[#A9A397]">
                            {image.width} × {image.height}
                          </span>
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() => removeImage(image.id)}
                        disabled={loading || uploading}
                        aria-label={`Remove ${image.name}`}
                        className="absolute right-3 top-3 flex size-7 items-center justify-center rounded-full border border-[#E8E3D9] bg-white/95 text-[#77736B] opacity-100 shadow-sm transition hover:border-red-200 hover:bg-red-50 hover:text-red-600 sm:opacity-0 sm:group-hover:opacity-100 disabled:cursor-not-allowed disabled:opacity-50 dark:border-[#494238] dark:bg-[#292620] dark:text-[#D0C9BC] dark:hover:bg-red-950/40 dark:hover:text-red-400"
                      >
                        <X size={14} />
                      </button>
                    </div>
                  ))}
                </div>

                <p className="mt-4 text-xs text-[#999286] dark:text-[#A9A397]">
                  Images will appear in the PDF in the order shown above.
                </p>
              </div>
            )}

            {/* PDF Settings */}
            <div className="mt-10 border-t border-[#EEEAE1] pt-8 dark:border-[#39352E]">
              <div className="mb-6 flex items-center gap-3">
                <div className="flex size-10 items-center justify-center rounded-xl bg-[#F2EDDF] text-[#927039] dark:bg-[#373024] dark:text-[#D4B778]">
                  <Settings2 size={19} />
                </div>

                <div>
                  <h3 className="font-bold text-[#292720] dark:text-[#F3EFE6]">
                    PDF Settings
                  </h3>
                  <p className="mt-0.5 text-xs text-[#89847A] dark:text-[#A9A397]">
                    Customize your document layout
                  </p>
                </div>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                {/* Page Size */}
                <div className="rounded-xl border border-[#E8E3D9] bg-[#FCFBF9] p-5 dark:border-[#494238] dark:bg-[#292620]">
                  <label
                    htmlFor="pdf-page-size"
                    className="mb-3 block text-sm font-bold text-[#39362F] dark:text-[#E5DFD3]"
                  >
                    PDF Page Size
                  </label>

                  <select
                    id="pdf-page-size"
                    value={pageSize}
                    disabled={loading}
                    onChange={(event) => setPageSize(event.target.value)}
                    className="w-full rounded-lg border border-[#DED7CA] bg-white px-4 py-3 text-sm text-[#39362F] outline-none transition focus:border-[#A78342] focus:ring-2 focus:ring-[#B89550]/15 disabled:opacity-60 dark:border-[#5A5040] dark:bg-[#211F1B] dark:text-[#F3EFE6]"
                  >
                    <option value="a4">A4</option>
                    <option value="letter">Letter</option>
                    <option value="a5">A5</option>
                  </select>

                  <p className="mt-2 text-xs text-[#999286] dark:text-[#A9A397]">
                    Choose your preferred document dimensions.
                  </p>
                </div>

                {/* Orientation */}
                <div className="rounded-xl border border-[#E8E3D9] bg-[#FCFBF9] p-5 dark:border-[#494238] dark:bg-[#292620]">
                  <label
                    htmlFor="pdf-orientation"
                    className="mb-3 block text-sm font-bold text-[#39362F] dark:text-[#E5DFD3]"
                  >
                    Page Orientation
                  </label>

                  <select
                    id="pdf-orientation"
                    value={orientation}
                    disabled={loading}
                    onChange={(event) => setOrientation(event.target.value)}
                    className="w-full rounded-lg border border-[#DED7CA] bg-white px-4 py-3 text-sm text-[#39362F] outline-none transition focus:border-[#A78342] focus:ring-2 focus:ring-[#B89550]/15 disabled:opacity-60 dark:border-[#5A5040] dark:bg-[#211F1B] dark:text-[#F3EFE6]"
                  >
                    <option value="portrait">Portrait</option>
                    <option value="landscape">Landscape</option>
                  </select>

                  <p className="mt-2 text-xs text-[#999286] dark:text-[#A9A397]">
                    Select portrait or landscape layout.
                  </p>
                </div>
              </div>
            </div>

            {/* Conversion Summary */}
            <div className="mt-8 flex flex-col gap-4 rounded-xl border border-[#E9E0CF] bg-[#F8F5ED] p-5 sm:flex-row sm:items-center sm:justify-between dark:border-[#51452F] dark:bg-[#2C271E]">
              <div className="flex items-center gap-3">
                <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-white text-[#A78342] shadow-sm dark:bg-[#393125] dark:text-[#D4B778]">
                  <FileText size={22} />
                </div>

                <div>
                  <p className="text-sm font-bold text-[#39362F] dark:text-[#F3EFE6]">
                    Your PDF Document
                  </p>
                  <p className="mt-1 text-xs text-[#89847A] dark:text-[#B5AD9E]">
                    {images.length} {images.length === 1 ? "page" : "pages"} · {pageSize.toUpperCase()} · {orientation}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2 text-xs font-medium text-[#927039] dark:text-[#D4B778]">
                <CheckCircle2 size={15} />
                Ready for conversion
              </div>
            </div>

            {/* Convert Button */}
            <button
              type="button"
              onClick={createPDF}
              disabled={images.length === 0 || loading || uploading}
              className="mt-6 flex w-full items-center justify-center gap-3 rounded-xl border border-[#A78342] bg-[#A78342] px-6 py-4 text-sm font-bold text-white shadow-[0_6px_18px_rgba(167,131,66,0.20)] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#927039] hover:bg-[#927039] hover:shadow-[0_10px_25px_rgba(167,131,66,0.25)] disabled:cursor-not-allowed disabled:opacity-40 disabled:shadow-none"
            >
              {loading ? (
                <>
                  <Loader2 size={19} className="animate-spin" />
                  Creating PDF...
                </>
              ) : (
                <>
                  <Download size={19} />
                  Convert and Download PDF
                </>
              )}
            </button>

            {loading && (
              <div
                className="mt-4 flex items-center justify-center gap-2 text-sm text-[#89847A] dark:text-[#A9A397]"
                role="status"
                aria-live="polite"
              >
                <Loader2 size={15} className="animate-spin text-[#A78342]" />
                Processing your images. Please keep this page open.
              </div>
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
                Your images are processed locally in your browser.
                Your files are not uploaded to our servers.
              </p>
            </div>

          </div>
        </div>

        {/* Bottom Information */}
        <div className="mt-8 grid gap-4 sm:grid-cols-3">
          {[
            {
              icon: Images,
              title: "Multiple Images",
              description: "Combine up to 20 images into one PDF document.",
            },
            {
              icon: Settings2,
              title: "Flexible Settings",
              description: "Choose page size and orientation for your PDF.",
            },
            {
              icon: ShieldCheck,
              title: "Private Processing",
              description: "Your images stay in your browser during conversion.",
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
