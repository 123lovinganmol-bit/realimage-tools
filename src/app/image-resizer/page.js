
"use client";

import { useState, useRef, useEffect } from "react";
import {
  Upload,
  Image as ImageIcon,
  Download,
  Lock,
  Unlock,
  RefreshCw,
  X,
  Loader2,
  AlertCircle,
} from "lucide-react";

const MAX_FILE_SIZE = 20 * 1024 * 1024;
const MAX_DIMENSION = 12000;
const MAX_PIXELS = 40000000;

const ALLOWED_TYPES = [
  "image/jpeg",
  "image/png",
  "image/webp",
];

const COMPRESSIBLE_FORMATS = ["image/jpeg", "image/webp"];

const FOCUS_CLASSES =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B89550] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F8F7F3] dark:focus-visible:ring-offset-[#171717]";

const formatBytes = (bytes) => {
  if (bytes === 0) return "0 Bytes";

  const units = ["Bytes", "KB", "MB", "GB"];
  const index = Math.floor(Math.log(bytes) / Math.log(1024));

  return `${(bytes / Math.pow(1024, index)).toFixed(2)} ${units[index]}`;
};

const canvasToBlob = (canvas, format, quality) =>
  new Promise((resolve, reject) => {
    try {
      canvas.toBlob(
        (blob) => {
          if (!blob) {
            reject(new Error("Image export failed."));
            return;
          }

          if (blob.type !== format) {
            reject(
              new Error(
                `Your browser does not support ${format === "image/webp" ? "WebP" : "this"} export format.`
              )
            );
            return;
          }

          resolve(blob);
        },
        format,
        quality
      );
    } catch (error) {
      reject(error);
    }
  });

export default function ImageResizer() {
  const [image, setImage] = useState(null);
  const [width, setWidth] = useState("");
  const [height, setHeight] = useState("");
  const [originalSize, setOriginalSize] = useState(null);
  const [locked, setLocked] = useState(true);

  const [format, setFormat] = useState("image/jpeg");
  const [quality, setQuality] = useState(90);

  const [mode, setMode] = useState("resize");
  const [targetSize, setTargetSize] = useState("50");

  const [resizedUrl, setResizedUrl] = useState(null);
  const [outputInfo, setOutputInfo] = useState(null);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fileInput = useRef(null);
  const originalUrlRef = useRef(null);
  const resizedUrlRef = useRef(null);
  const requestIdRef = useRef(0);
  const mountedRef = useRef(false);

  useEffect(() => {
    mountedRef.current = true;

    return () => {
      mountedRef.current = false;
      requestIdRef.current += 1;

      if (originalUrlRef.current) {
        URL.revokeObjectURL(originalUrlRef.current);
        originalUrlRef.current = null;
      }

      if (resizedUrlRef.current) {
        URL.revokeObjectURL(resizedUrlRef.current);
        resizedUrlRef.current = null;
      }
    };
  }, []);

  const clearResizedImage = () => {
    if (resizedUrlRef.current) {
      URL.revokeObjectURL(resizedUrlRef.current);
      resizedUrlRef.current = null;
    }

    setResizedUrl(null);
    setOutputInfo(null);
  };

  const handleImage = (file) => {
    if (!file) return;

    setError("");

    if (!ALLOWED_TYPES.includes(file.type)) {
      setError("Please upload a JPG, PNG or WebP image.");
      return;
    }

    if (file.size > MAX_FILE_SIZE) {
      setError("Image size must be less than 20 MB.");
      return;
    }

    const requestId = ++requestIdRef.current;

    setLoading(true);
    clearResizedImage();

    const url = URL.createObjectURL(file);
    const img = new window.Image();

    img.onload = () => {
      if (
        !mountedRef.current ||
        requestId !== requestIdRef.current
      ) {
        URL.revokeObjectURL(url);
        return;
      }

      const imageWidth = img.naturalWidth;
      const imageHeight = img.naturalHeight;

      if (
        imageWidth < 1 ||
        imageHeight < 1 ||
        imageWidth > MAX_DIMENSION ||
        imageHeight > MAX_DIMENSION ||
        imageWidth * imageHeight > MAX_PIXELS
      ) {
        URL.revokeObjectURL(url);
        setLoading(false);
        setError(
          "This image is too large. Maximum dimensions are 12,000 pixels per side and 40 megapixels."
        );
        return;
      }

      if (originalUrlRef.current) {
        URL.revokeObjectURL(originalUrlRef.current);
      }

      originalUrlRef.current = url;

      setImage({
        url,
        name: file.name,
        element: img,
        fileSize: file.size,
      });

      setOriginalSize({
        width: imageWidth,
        height: imageHeight,
      });

      setWidth(String(imageWidth));
      setHeight(String(imageHeight));
      setLoading(false);
    };

    img.onerror = () => {
      URL.revokeObjectURL(url);

      if (
        !mountedRef.current ||
        requestId !== requestIdRef.current
      ) {
        return;
      }

      setLoading(false);
      setError(
        "Unable to load this image. It may be damaged or unsupported."
      );
    };

    img.src = url;
  };

  const updateWidth = (value) => {
    setWidth(value);
    clearResizedImage();
    setError("");

    if (locked && originalSize && value !== "") {
      const newWidth = Number(value);

      if (Number.isFinite(newWidth)) {
        setHeight(
          String(
            Math.max(
              1,
              Math.round(
                (newWidth * originalSize.height) /
                originalSize.width
              )
            )
          )
        );
      }
    }
  };

  const updateHeight = (value) => {
    setHeight(value);
    clearResizedImage();
    setError("");

    if (locked && originalSize && value !== "") {
      const newHeight = Number(value);

      if (Number.isFinite(newHeight)) {
        setWidth(
          String(
            Math.max(
              1,
              Math.round(
                (newHeight * originalSize.width) /
                originalSize.height
              )
            )
          )
        );
      }
    }
  };

  const drawImageOnCanvas = (
    canvas,
    imageElement,
    w,
    h,
    outputFormat
  ) => {
    canvas.width = w;
    canvas.height = h;

    const ctx = canvas.getContext("2d");

    if (!ctx) {
      throw new Error("Your browser could not create a canvas.");
    }

    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = "high";

    if (outputFormat === "image/jpeg") {
      ctx.fillStyle = "#ffffff";
      ctx.fillRect(0, 0, w, h);
    }

    ctx.drawImage(imageElement, 0, 0, w, h);
  };

  const normalResize = async (requestId) => {
    const w = Number(width);
    const h = Number(height);

    if (
      !Number.isInteger(w) ||
      !Number.isInteger(h) ||
      w < 1 ||
      h < 1 ||
      w > MAX_DIMENSION ||
      h > MAX_DIMENSION ||
      w * h > MAX_PIXELS
    ) {
      throw new Error(
        "Enter valid dimensions. Maximum 12,000 pixels per side and 40 megapixels."
      );
    }

    const canvas = document.createElement("canvas");

    try {
      drawImageOnCanvas(
        canvas,
        image.element,
        w,
        h,
        format
      );

      const isCompressible = COMPRESSIBLE_FORMATS.includes(format);

      let bestBlob = await canvasToBlob(
        canvas,
        format,
        isCompressible ? quality / 100 : undefined
      );

      let qualityUsed = isCompressible ? quality : null;

      if (
        !mountedRef.current ||
        requestId !== requestIdRef.current
      ) {
        return null;
      }

      if (
        isCompressible &&
        bestBlob.size >= image.fileSize
      ) {
        let smallestBlob = bestBlob;
        let smallestQuality = quality;

        let bestSmallerBlob = null;
        let bestSmallerQuality = null;

        let low = 10;
        let high = quality - 1;

        for (
          let attempt = 0;
          attempt < 7 && low <= high;
          attempt++
        ) {
          const middle = Math.floor((low + high) / 2);

          const testBlob = await canvasToBlob(
            canvas,
            format,
            middle / 100
          );

          if (
            !mountedRef.current ||
            requestId !== requestIdRef.current
          ) {
            return null;
          }

          if (testBlob.size < smallestBlob.size) {
            smallestBlob = testBlob;
            smallestQuality = middle;
          }

          if (testBlob.size < image.fileSize) {
            bestSmallerBlob = testBlob;
            bestSmallerQuality = middle;
            low = middle + 1;
          } else {
            high = middle - 1;
          }
        }

        if (bestSmallerBlob) {
          bestBlob = bestSmallerBlob;
          qualityUsed = bestSmallerQuality;
        } else {
          bestBlob = smallestBlob;
          qualityUsed = smallestQuality;
        }
      }

      return {
        blob: bestBlob,
        width: w,
        height: h,
        qualityUsed,
        targetAchieved: null,
      };
    } finally {
      canvas.width = 0;
      canvas.height = 0;
    }
  };

  const compressToTargetSize = async (requestId) => {
    if (format !== "image/jpeg") {
      throw new Error(
        "Target File Size mode currently supports JPG only. Select JPG to continue."
      );
    }

    const targetKB = Number(targetSize);

    if (
      !Number.isFinite(targetKB) ||
      targetKB < 5 ||
      targetKB > 20480
    ) {
      throw new Error(
        "Enter a target size between 5 KB and 20,480 KB."
      );
    }

    const targetBytes = targetKB * 1024;

    const originalWidth = image.element.naturalWidth;
    const originalHeight = image.element.naturalHeight;

    let currentWidth = originalWidth;
    let currentHeight = originalHeight;

    let smallestResult = null;
    let finalResult = null;

    const canvas = document.createElement("canvas");

    try {
      for (let attempt = 0; attempt < 15; attempt++) {
        if (
          !mountedRef.current ||
          requestId !== requestIdRef.current
        ) {
          return null;
        }

        drawImageOnCanvas(
          canvas,
          image.element,
          currentWidth,
          currentHeight,
          "image/jpeg"
        );

        const minimumBlob = await canvasToBlob(
          canvas,
          "image/jpeg",
          0.1
        );

        if (
          !mountedRef.current ||
          requestId !== requestIdRef.current
        ) {
          return null;
        }

        if (
          !smallestResult ||
          minimumBlob.size < smallestResult.blob.size
        ) {
          smallestResult = {
            blob: minimumBlob,
            width: currentWidth,
            height: currentHeight,
            qualityUsed: 10,
          };
        }

        if (minimumBlob.size > targetBytes) {
          const reductionFactor =
            Math.sqrt(targetBytes / minimumBlob.size) * 0.9;

          const nextWidth = Math.max(
            1,
            Math.floor(currentWidth * reductionFactor)
          );

          const nextHeight = Math.max(
            1,
            Math.floor(currentHeight * reductionFactor)
          );

          if (
            nextWidth >= currentWidth &&
            nextHeight >= currentHeight
          ) {
            break;
          }

          currentWidth = nextWidth;
          currentHeight = nextHeight;

          continue;
        }

        let low = 10;
        let high = 100;

        let bestBlob = minimumBlob;
        let bestQuality = 10;

        for (let search = 0; search < 8; search++) {
          const middle = Math.floor((low + high) / 2);

          const testBlob = await canvasToBlob(
            canvas,
            "image/jpeg",
            middle / 100
          );

          if (
            !mountedRef.current ||
            requestId !== requestIdRef.current
          ) {
            return null;
          }

          if (testBlob.size <= targetBytes) {
            bestBlob = testBlob;
            bestQuality = middle;
            low = middle + 1;
          } else {
            high = middle - 1;
          }
        }

        finalResult = {
          blob: bestBlob,
          width: currentWidth,
          height: currentHeight,
          qualityUsed: bestQuality,
        };

        break;
      }

      const result = finalResult || smallestResult;

      if (!result) {
        throw new Error("Unable to compress this image.");
      }

      return {
        ...result,
        targetAchieved: result.blob.size <= targetBytes,
      };
    } finally {
      canvas.width = 0;
      canvas.height = 0;
    }
  };

  const resizeImage = async () => {
    if (!image || loading) return;

    setError("");
    clearResizedImage();
    setLoading(true);

    const requestId = requestIdRef.current;

    try {
      const result =
        mode === "target"
          ? await compressToTargetSize(requestId)
          : await normalResize(requestId);

      if (
        !result ||
        !mountedRef.current ||
        requestId !== requestIdRef.current
      ) {
        return;
      }

      const newUrl = URL.createObjectURL(result.blob);

      if (resizedUrlRef.current) {
        URL.revokeObjectURL(resizedUrlRef.current);
      }

      resizedUrlRef.current = newUrl;
      setResizedUrl(newUrl);

      const difference = image.fileSize - result.blob.size;

      const percentage = Math.abs(
        (difference / image.fileSize) * 100
      );

      setOutputInfo({
        originalBytes: image.fileSize,
        outputBytes: result.blob.size,
        qualityUsed: result.qualityUsed,
        width: result.width,
        height: result.height,
        isSmaller: result.blob.size < image.fileSize,
        percentage: percentage.toFixed(1),
        targetAchieved: result.targetAchieved,
        targetBytes:
          mode === "target"
            ? Number(targetSize) * 1024
            : null,
      });
    } catch (err) {
      console.error("Image processing error:", err);

      if (mountedRef.current) {
        setError(
          err.message ||
          "Image processing failed. Try another image."
        );
      }
    } finally {
      if (mountedRef.current) {
        setLoading(false);
      }
    }
  };

  const downloadImage = () => {
    if (!resizedUrl || loading) return;

    const extension =
      format === "image/jpeg"
        ? "jpg"
        : format === "image/png"
          ? "png"
          : "webp";

    const link = document.createElement("a");

    link.href = resizedUrl;
    link.download = `realimagetools-${mode === "target" ? "compressed" : "resized"}.${extension}`;

    document.body.appendChild(link);
    link.click();
    link.remove();
  };

  const reset = () => {
    requestIdRef.current += 1;

    if (originalUrlRef.current) {
      URL.revokeObjectURL(originalUrlRef.current);
      originalUrlRef.current = null;
    }

    clearResizedImage();

    setImage(null);
    setWidth("");
    setHeight("");
    setOriginalSize(null);
    setError("");
    setLoading(false);

    if (fileInput.current) {
      fileInput.current.value = "";
    }
  };

  return (
    <section className="min-h-screen overflow-hidden bg-[#F6F4EF] px-4 py-12 transition-colors duration-300 sm:px-6 lg:py-16 dark:bg-[#171613]">

      <div className="mx-auto max-w-7xl">

        {/* Page Heading */}
        <div className="mb-10 border-b border-[#DED8CC] pb-8 dark:border-[#3B3830]">

          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">

            <div>
              <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#DCCDAF] bg-[#F0E9DA] px-3 py-1.5 dark:border-[#5B4D34] dark:bg-[#29251D]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#A78342]" />
                <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#80602D] dark:text-[#D4B778]">
                  RealImage Tools / Image Utilities
                </span>
              </div>

              <h1 className="text-4xl font-bold tracking-tight text-[#24221E] sm:text-5xl dark:text-[#F3EFE6]">
                Image <span className="text-[#A78342] dark:text-[#D4B778]">Resizer</span>
              </h1>

              <p className="mt-4 max-w-xl text-sm leading-7 text-[#777166] sm:text-base dark:text-[#AAA397]">
                Refine your image dimensions and optimize file size.
                A simple, precise workspace for better image control.
              </p>
            </div>

            <div className="hidden items-center gap-3 border-l border-[#DED8CC] pl-6 sm:flex dark:border-[#3B3830]">
              <div className="flex h-11 w-11 items-center justify-center rounded-full border border-[#DCCDAF] bg-[#F0E9DA] text-[#927039] dark:border-[#5B4D34] dark:bg-[#29251D] dark:text-[#D4B778]">
                <ImageIcon size={20} strokeWidth={1.5} />
              </div>
              <div>
                <p className="text-xs font-semibold tracking-wide text-[#39352E] dark:text-[#EAE5DA]">
                  Private Processing
                </p>
                <p className="mt-1 text-[11px] text-[#898276] dark:text-[#A8ADB4]">
                  Runs in your browser
                </p>
              </div>
            </div>

          </div>
        </div>

        {/* Main Workspace */}
        <div className="grid items-start gap-7 lg:grid-cols-[minmax(0,1fr)_390px]">

          {/* LEFT: Image Workspace */}
          <div className="min-w-0">

            <div className="overflow-hidden rounded-2xl border border-[#E1DBD0] bg-white shadow-[0_14px_45px_rgba(42,35,23,0.055)] dark:border-[#39362F] dark:bg-[#211F1B]">

              {/* Workspace Header */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#EAE5DB] px-5 py-5 sm:px-7 dark:border-[#39362F]">

                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#A78342] dark:text-[#D4B778]">
                    Workspace
                  </p>
                  <h2 className="mt-1 text-lg font-semibold tracking-tight text-[#292720] dark:text-[#F3EFE6]">
                    Image Preview
                  </h2>
                </div>

                {image && (
                  <button
                    type="button"
                    onClick={reset}
                    disabled={loading}
                    className={`inline-flex items-center gap-2 rounded-full border border-[#E9D7D4] px-3.5 py-2 text-xs font-medium text-red-600 transition hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-50 dark:border-red-900/50 dark:hover:bg-red-950/30 ${FOCUS_CLASSES}`}
                  >
                    <X size={14} aria-hidden="true" />
                    Remove image
                  </button>
                )}

              </div>

              {/* Image Canvas Area */}
              <div className="p-4 sm:p-7">

                {!image ? (
                  <button
                    type="button"
                    onClick={() => fileInput.current?.click()}
                    disabled={loading}
                    aria-describedby="upload-description"
                    className={`group relative flex min-h-[380px] w-full flex-col items-center justify-center overflow-hidden rounded-xl border border-dashed border-[#CFC3AA] bg-[#F9F7F2] px-5 py-12 text-center transition duration-300 hover:border-[#A78342] hover:bg-[#F4EFE5] disabled:cursor-not-allowed dark:border-[#625640] dark:bg-[#191815] dark:hover:border-[#B89550] dark:hover:bg-[#27231B] ${FOCUS_CLASSES}`}
                  >

                    <div className="pointer-events-none absolute inset-3 rounded-lg border border-[#E9E3D8] dark:border-[#39352C]" />

                    <div className="relative mb-7 flex h-[76px] w-[76px] items-center justify-center rounded-2xl border border-[#E4D6BA] bg-white text-[#A78342] shadow-[0_8px_25px_rgba(90,68,29,0.08)] transition duration-300 group-hover:-translate-y-1 group-hover:shadow-[0_12px_30px_rgba(90,68,29,0.13)] dark:border-[#625640] dark:bg-[#28241C] dark:text-[#D4B778]">
                      <Upload size={30} strokeWidth={1.5} />
                    </div>

                    <span className="relative text-xl font-semibold tracking-tight text-[#302D26] dark:text-[#F3EFE6]">
                      Choose an image to begin
                    </span>

                    <span
                      id="upload-description"
                      className="relative mt-3 max-w-sm text-sm leading-6 text-[#827B6F] dark:text-[#AAA397]"
                    >
                      Drag-free, straightforward uploading. Select an image
                      from your device to start resizing.
                    </span>

                    <span className="relative mt-7 inline-flex items-center gap-2 rounded-md bg-[#9B783D] px-6 py-3 text-xs font-semibold tracking-wide text-white shadow-sm transition group-hover:bg-[#80602F]">
                      <Upload size={15} />
                      Browse Images
                    </span>

                    <span className="relative mt-5 text-[10px] font-medium uppercase tracking-[0.16em] text-[#999184] dark:text-[#8D887D]">
                      JPG &nbsp;·&nbsp; PNG &nbsp;·&nbsp; WEBP
                      &nbsp; / &nbsp; UP TO 20 MB
                    </span>

                  </button>
                ) : (
                  <div className="overflow-hidden rounded-xl border border-[#E2DDD3] bg-[#F2F0EA] dark:border-[#39362F] dark:bg-[#191815]">

                    <div className="flex items-center justify-between border-b border-[#E2DDD3] px-4 py-3 dark:border-[#39362F]">
                      <div className="flex items-center gap-2">
                        <span className="h-2 w-2 rounded-full bg-[#A78342]" />
                        <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#766F62] dark:text-[#AAA397]">
                          {resizedUrl ? "Resized Preview" : "Original Preview"}
                        </span>
                      </div>

                      <span className="text-[10px] font-medium text-[#8D8578] dark:text-[#8F8A80]">
                        {formatBytes(image.fileSize)}
                      </span>
                    </div>

                    <div
                      className="flex min-h-[380px] items-center justify-center p-5 sm:p-8"
                      aria-label="Image preview"
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={resizedUrl || image.url}
                        alt={`Preview of ${image.name}`}
                        aria-live="off"
                        className="max-h-[480px] max-w-full rounded-sm object-contain shadow-[0_8px_25px_rgba(0,0,0,0.10)]"
                      />
                    </div>

                    <div className="border-t border-[#E2DDD3] bg-white/70 px-4 py-3 dark:border-[#39362F] dark:bg-[#211F1B]">
                      <p className="break-all text-xs font-medium text-[#5F594F] dark:text-[#D0C9BC]">
                        {image.name}
                      </p>
                    </div>

                  </div>
                )}

                <input
                  ref={fileInput}
                  id="image-upload"
                  type="file"
                  accept="image/png,image/jpeg,image/webp"
                  disabled={loading}
                  aria-label="Choose an image to resize"
                  className="sr-only"
                  onChange={(e) => {
                    handleImage(e.target.files?.[0]);
                    e.target.value = "";
                  }}
                />

                {image && originalSize && (
                  <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3">

                    <div className="rounded-lg border border-[#E9E3D8] bg-[#FAF9F6] px-4 py-3 dark:border-[#39362F] dark:bg-[#25231F]">
                      <p className="text-[9px] font-semibold uppercase tracking-[0.15em] text-[#928A7C]">
                        Original Width
                      </p>
                      <p className="mt-1.5 text-base font-semibold tabular-nums text-[#37332B] dark:text-[#EEE8DC]">
                        {originalSize.width.toLocaleString()} <span className="text-xs font-normal text-[#8D8578]">px</span>
                      </p>
                    </div>

                    <div className="rounded-lg border border-[#E9E3D8] bg-[#FAF9F6] px-4 py-3 dark:border-[#39362F] dark:bg-[#25231F]">
                      <p className="text-[9px] font-semibold uppercase tracking-[0.15em] text-[#928A7C]">
                        Original Height
                      </p>
                      <p className="mt-1.5 text-base font-semibold tabular-nums text-[#37332B] dark:text-[#EEE8DC]">
                        {originalSize.height.toLocaleString()} <span className="text-xs font-normal text-[#8D8578]">px</span>
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => fileInput.current?.click()}
                      disabled={loading}
                      className={`col-span-2 flex items-center justify-center gap-2 rounded-lg border border-[#DCCDAF] bg-[#F5F0E5] px-4 py-3 text-xs font-semibold text-[#80602D] transition hover:bg-[#EEE5D3] disabled:cursor-not-allowed disabled:opacity-50 sm:col-span-1 dark:border-[#5B4D34] dark:bg-[#29251D] dark:text-[#D4B778] dark:hover:bg-[#383020] ${FOCUS_CLASSES}`}
                    >
                      <RefreshCw size={14} />
                      Change Image
                    </button>

                  </div>
                )}

              </div>

              {resizedUrl && (
                <p className="sr-only" role="status">
                  Image processing completed. Your resized image is ready.
                </p>
              )}

            </div>

            {/* Privacy Strip */}
            <div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#E5DED1] bg-[#F0EBDD] px-5 py-4 dark:border-[#39352C] dark:bg-[#211F1B]">
              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-[#927039] dark:bg-[#30291E] dark:text-[#D4B778]">
                  <Lock size={15} />
                </div>
                <div>
                  <p className="text-xs font-semibold text-[#4A4438] dark:text-[#E5DFD3]">
                    Your images stay yours.
                  </p>
                  <p className="mt-1 text-[11px] text-[#827B6F] dark:text-[#AAA397]">
                    Processing happens directly in your browser.
                  </p>
                </div>
              </div>

              <span className="text-[9px] font-semibold uppercase tracking-[0.17em] text-[#99845C] dark:text-[#C2A66D]">
                Private & Secure
              </span>
            </div>

          </div>

          {/* RIGHT: Settings Panel */}
          <aside className="h-fit overflow-hidden rounded-2xl border border-[#DDD5C6] bg-white shadow-[0_14px_45px_rgba(42,35,23,0.065)] dark:border-[#39362F] dark:bg-[#211F1B]">

            {/* Settings Heading */}
            <div className="border-b border-[#EAE5DB] bg-[#FAF8F3] px-6 py-6 dark:border-[#39362F] dark:bg-[#27241E]">
              <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#A78342] dark:text-[#D4B778]">
                Configuration
              </p>

              <h2 className="mt-2 text-xl font-semibold tracking-tight text-[#292720] dark:text-[#F3EFE6]">
                Resize Settings
              </h2>

              <p className="mt-2 text-xs leading-5 text-[#827B6F] dark:text-[#AAA397]">
                Adjust the output according to your requirements.
              </p>
            </div>

            <div className="space-y-6 p-5 sm:p-6">

              {/* Processing Mode */}
              <div>
                <div className="mb-3 flex items-center justify-between">
                  <label className="text-[10px] font-semibold uppercase tracking-[0.15em] text-[#777064] dark:text-[#AAA397]">
                    Processing Mode
                  </label>
                  <span className="text-[10px] text-[#A78342] dark:text-[#D4B778]">
                    STEP 01
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-2">

                  <button
                    type="button"
                    disabled={!image || loading}
                    aria-pressed={mode === "resize"}
                    onClick={() => {
                      setMode("resize");
                      clearResizedImage();
                      setError("");
                    }}
                    className={`rounded-lg border p-3 text-left transition duration-200 disabled:cursor-not-allowed disabled:opacity-50 ${FOCUS_CLASSES} ${mode === "resize"
                        ? "border-[#B89550] bg-[#F5F0E5] shadow-[inset_0_0_0_1px_#B89550] dark:border-[#B89550] dark:bg-[#30291E]"
                        : "border-[#E6E0D5] bg-white hover:border-[#C7B58F] hover:bg-[#FAF9F6] dark:border-[#48443A] dark:bg-[#211F1B] dark:hover:border-[#8F7546] dark:hover:bg-[#292722]"
                      }`}
                  >
                    <span className={`block text-xs font-semibold ${mode === "resize" ? "text-[#80602D] dark:text-[#E5CC98]" : "text-[#625D53] dark:text-[#D0C9BC]"}`}>
                      Normal Resize
                    </span>
                    <span className="mt-1 block text-[10px] leading-4 text-[#918A7D] dark:text-[#928D82]">
                      Set dimensions
                    </span>
                  </button>

                  <button
                    type="button"
                    disabled={!image || loading}
                    aria-pressed={mode === "target"}
                    onClick={() => {
                      setMode("target");
                      setFormat("image/jpeg");
                      clearResizedImage();
                      setError("");
                    }}
                    className={`rounded-lg border p-3 text-left transition duration-200 disabled:cursor-not-allowed disabled:opacity-50 ${FOCUS_CLASSES} ${mode === "target"
                        ? "border-[#B89550] bg-[#F5F0E5] shadow-[inset_0_0_0_1px_#B89550] dark:border-[#B89550] dark:bg-[#30291E]"
                        : "border-[#E6E0D5] bg-white hover:border-[#C7B58F] hover:bg-[#FAF9F6] dark:border-[#48443A] dark:bg-[#211F1B] dark:hover:border-[#8F7546] dark:hover:bg-[#292722]"
                      }`}
                  >
                    <span className={`block text-xs font-semibold ${mode === "target" ? "text-[#80602D] dark:text-[#E5CC98]" : "text-[#625D53] dark:text-[#D0C9BC]"}`}>
                      Target Size
                    </span>
                    <span className="mt-1 block text-[10px] leading-4 text-[#918A7D] dark:text-[#928D82]">
                      Limit file size
                    </span>
                  </button>

                </div>
              </div>

              <div className="h-px bg-[#EAE5DB] dark:bg-[#39362F]" />

              {mode === "resize" ? (
                <>
                  {/* Dimensions */}
                  <div>
                    <div className="mb-3 flex items-center justify-between">
                      <label className="text-[10px] font-semibold uppercase tracking-[0.15em] text-[#777064] dark:text-[#AAA397]">
                        Image Dimensions
                      </label>
                      <span className="text-[10px] text-[#A78342] dark:text-[#D4B778]">
                        STEP 02
                      </span>
                    </div>

                    <div className="grid grid-cols-2 gap-3">

                      <div>
                        <label
                          htmlFor="resize-width"
                          className="mb-2 block text-xs font-medium text-[#555044] dark:text-[#D0C9BC]"
                        >
                          Width
                        </label>

                        <div className="relative">
                          <input
                            id="resize-width"
                            type="number"
                            min="1"
                            max={MAX_DIMENSION}
                            value={width}
                            onChange={(e) => updateWidth(e.target.value)}
                            disabled={!image || loading}
                            className={`w-full rounded-lg border border-[#DCD5C9] bg-[#FAF9F6] px-3 py-3 pr-9 text-sm font-semibold tabular-nums text-[#292720] outline-none transition placeholder:font-normal focus:border-[#B89550] focus:ring-2 focus:ring-[#B89550]/15 disabled:opacity-50 dark:border-[#48443A] dark:bg-[#191815] dark:text-[#F3EFE6] ${FOCUS_CLASSES}`}
                          />
                          <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-[10px] text-[#928A7C]">
                            PX
                          </span>
                        </div>
                      </div>

                      <div>
                        <label
                          htmlFor="resize-height"
                          className="mb-2 block text-xs font-medium text-[#555044] dark:text-[#D0C9BC]"
                        >
                          Height
                        </label>

                        <div className="relative">
                          <input
                            id="resize-height"
                            type="number"
                            min="1"
                            max={MAX_DIMENSION}
                            value={height}
                            onChange={(e) => updateHeight(e.target.value)}
                            disabled={!image || loading}
                            className={`w-full rounded-lg border border-[#DCD5C9] bg-[#FAF9F6] px-3 py-3 pr-9 text-sm font-semibold tabular-nums text-[#292720] outline-none transition placeholder:font-normal focus:border-[#B89550] focus:ring-2 focus:ring-[#B89550]/15 disabled:opacity-50 dark:border-[#48443A] dark:bg-[#191815] dark:text-[#F3EFE6] ${FOCUS_CLASSES}`}
                          />
                          <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-[10px] text-[#928A7C]">
                            PX
                          </span>
                        </div>
                      </div>

                    </div>
                  </div>

                  {/* Aspect Ratio */}
                  <button
                    type="button"
                    disabled={!image || loading}
                    onClick={() => setLocked((previous) => !previous)}
                    aria-pressed={locked}
                    className={`flex w-full items-center justify-between rounded-lg border px-4 py-3 transition hover:border-[#C7B58F] hover:bg-[#FAF9F6] disabled:cursor-not-allowed disabled:opacity-50 dark:border-[#48443A] dark:hover:border-[#8F7546] dark:hover:bg-[#292722] ${FOCUS_CLASSES}`}
                  >
                    <span className="flex items-center gap-3">
                      <span className="flex h-8 w-8 items-center justify-center rounded-md bg-[#F0EBDD] text-[#927039] dark:bg-[#30291E] dark:text-[#D4B778]">
                        {locked ? <Lock size={15} /> : <Unlock size={15} />}
                      </span>
                      <span className="text-left">
                        <span className="block text-xs font-semibold text-[#4A4438] dark:text-[#E5DFD3]">
                          Maintain Aspect Ratio
                        </span>
                        <span className="mt-1 block text-[10px] text-[#928A7C]">
                          {locked ? "Proportions are locked" : "Free dimension adjustment"}
                        </span>
                      </span>
                    </span>

                    <span className={`relative h-5 w-9 rounded-full transition ${locked ? "bg-[#A78342]" : "bg-[#D0C9BC] dark:bg-[#625C50]"}`}>
                      <span className={`absolute top-0.5 h-4 w-4 rounded-full bg-white shadow-sm transition ${locked ? "left-[18px]" : "left-0.5"}`} />
                    </span>
                  </button>

                  <div className="h-px bg-[#EAE5DB] dark:bg-[#39362F]" />

                  {/* Output Format */}
                  <div>
                    <div className="mb-3 flex items-center justify-between">
                      <label
                        htmlFor="resize-format"
                        className="text-[10px] font-semibold uppercase tracking-[0.15em] text-[#777064] dark:text-[#AAA397]"
                      >
                        Output Format
                      </label>
                      <span className="text-[10px] text-[#A78342] dark:text-[#D4B778]">
                        STEP 03
                      </span>
                    </div>

                    <select
                      id="resize-format"
                      value={format}
                      onChange={(e) => {
                        setFormat(e.target.value);
                        clearResizedImage();
                        setError("");
                      }}
                      disabled={!image || loading}
                      className={`w-full appearance-none rounded-lg border border-[#DCD5C9] bg-[#FAF9F6] px-4 py-3 text-sm font-medium text-[#292720] outline-none transition focus:border-[#B89550] disabled:opacity-50 dark:border-[#48443A] dark:bg-[#191815] dark:text-[#F3EFE6] ${FOCUS_CLASSES}`}
                    >
                      <option value="image/jpeg">JPG</option>
                      <option value="image/png">PNG</option>
                      <option value="image/webp">WEBP</option>
                    </select>
                  </div>

                  {/* Quality */}
                  {COMPRESSIBLE_FORMATS.includes(format) && (
                    <div>
                      <label
                        htmlFor="resize-quality"
                        className="mb-3 flex items-center justify-between text-xs font-medium text-[#555044] dark:text-[#D0C9BC]"
                      >
                        <span>Image Quality</span>
                        <span className="rounded-md border border-[#E4D7BF] bg-[#F5F0E5] px-2.5 py-1 text-[11px] font-semibold text-[#80602D] dark:border-[#5B4D34] dark:bg-[#30291E] dark:text-[#D4B778]">
                          {quality}%
                        </span>
                      </label>

                      <input
                        id="resize-quality"
                        type="range"
                        min="10"
                        max="100"
                        value={quality}
                        aria-valuetext={`${quality}% quality`}
                        disabled={!image || loading}
                        onChange={(e) => {
                          setQuality(Number(e.target.value));
                          clearResizedImage();
                        }}
                        className={`w-full cursor-pointer accent-[#A78342] disabled:opacity-50 ${FOCUS_CLASSES}`}
                      />

                      <div className="mt-2 flex justify-between text-[10px] text-[#928A7C]">
                        <span>Smaller file</span>
                        <span>Best quality</span>
                      </div>

                      <p className="mt-3 text-[11px] leading-5 text-[#827B6F] dark:text-[#AAA397]">
                        Lower quality usually creates a smaller file.
                      </p>
                    </div>
                  )}

                  {/* PNG Information */}
                  {format === "image/png" && (
                    <div className="rounded-lg border border-[#E6E0D5] bg-[#F8F7F3] p-4 text-sm dark:border-[#48443A] dark:bg-[#24221E]">
                      <p className="font-semibold text-[#302E29] dark:text-[#E8E2D7]">
                        PNG - Lossless Format
                      </p>
                      <p className="mt-2 text-xs leading-5 text-[#777166] dark:text-[#AAA397]">
                        PNG preserves image quality and transparency.
                        File sizes may be larger than JPG or WebP.
                        Quality compression is not applied.
                      </p>
                    </div>
                  )}
                </>
              ) : (
                <>
                  {/* Target Size */}
                  <div>
                    <div className="mb-3 flex items-center justify-between">
                      <label
                        htmlFor="target-size"
                        className="text-[10px] font-semibold uppercase tracking-[0.15em] text-[#777064] dark:text-[#AAA397]"
                      >
                        Maximum File Size
                      </label>
                      <span className="text-[10px] text-[#A78342] dark:text-[#D4B778]">
                        STEP 02
                      </span>
                    </div>

                    <div className="relative">
                      <input
                        id="target-size"
                        type="number"
                        min="5"
                        max="20480"
                        step="1"
                        value={targetSize}
                        onChange={(e) => {
                          setTargetSize(e.target.value);
                          clearResizedImage();
                          setError("");
                        }}
                        disabled={!image || loading}
                        className={`w-full rounded-lg border border-[#DCD5C9] bg-[#FAF9F6] px-4 py-3 pr-14 text-sm font-semibold text-[#292720] outline-none transition focus:border-[#B89550] disabled:opacity-50 dark:border-[#48443A] dark:bg-[#191815] dark:text-[#F3EFE6] ${FOCUS_CLASSES}`}
                        placeholder="Enter size in KB"
                      />
                      <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-xs font-semibold text-[#928A7C]">
                        KB
                      </span>
                    </div>

                    <p className="mt-2 text-[11px] text-[#827B6F] dark:text-[#AAA397]">
                      Minimum 5 KB · Maximum 20,480 KB
                    </p>
                  </div>

                  <div className="rounded-lg border border-[#E7DCC4] bg-[#F5F0E5] p-4 dark:border-[#665331] dark:bg-[#30291E]">
                    <div className="flex items-center gap-2">
                      <RefreshCw size={15} className="text-[#927039] dark:text-[#D4B778]" />
                      <p className="text-xs font-semibold text-[#80602D] dark:text-[#D4B778]">
                        Automatic JPG Compression
                      </p>
                    </div>

                    <p className="mt-2 text-[11px] leading-5 text-[#806F50] dark:text-[#C5AE7D]">
                      RealImage Tools will adjust image quality first. If needed,
                      it will reduce dimensions while maintaining the aspect
                      ratio to reach your target size.
                    </p>
                  </div>
                </>
              )}

              {/* Main Action */}
              <div className="pt-1">
                <button
                  type="button"
                  onClick={resizeImage}
                  disabled={!image || loading}
                  className={`group flex w-full items-center justify-center gap-3 rounded-lg bg-[#927039] px-4 py-4 text-sm font-semibold tracking-wide text-white shadow-[0_6px_18px_rgba(125,91,36,0.18)] transition duration-200 hover:-translate-y-0.5 hover:bg-[#795B2F] hover:shadow-[0_9px_22px_rgba(125,91,36,0.23)] disabled:translate-y-0 disabled:cursor-not-allowed disabled:bg-[#D0C9BC] disabled:shadow-none dark:disabled:bg-[#48443A] ${FOCUS_CLASSES}`}
                >
                  {loading ? (
                    <>
                      <Loader2 size={18} className="animate-spin" aria-hidden="true" />
                      Processing...
                    </>
                  ) : (
                    <>
                      <RefreshCw size={17} className="transition-transform duration-300 group-hover:rotate-45" aria-hidden="true" />
                      {mode === "target"
                        ? "Compress to Target Size"
                        : "Resize Image"}
                    </>
                  )}
                </button>

                <p className="mt-3 text-center text-[10px] text-[#999184] dark:text-[#8D887D]">
                  {image ? "Ready to process your image" : "Upload an image to enable processing"}
                </p>
              </div>

              {/* Results */}
              {resizedUrl && !loading && (
                <div className="space-y-4 border-t border-[#EAE5DB] pt-5 dark:border-[#39362F]">

                  <div>
                    <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#A78342] dark:text-[#D4B778]">
                      Processing Complete
                    </p>
                    <h3 className="mt-1 text-lg font-semibold tracking-tight text-[#292720] dark:text-[#F3EFE6]">
                      Your Image Is Ready
                    </h3>
                  </div>

                  <button
                    type="button"
                    onClick={downloadImage}
                    className={`flex w-full items-center justify-center gap-2 rounded-lg border border-[#B89550] bg-[#F5F0E5] px-4 py-3.5 text-sm font-semibold text-[#80602D] transition hover:bg-[#EEE5D3] dark:border-[#B89550] dark:bg-[#30291E] dark:text-[#D4B778] dark:hover:bg-[#3A3122] ${FOCUS_CLASSES}`}
                  >
                    <Download size={17} aria-hidden="true" />
                    Download Image
                  </button>

                  {outputInfo && (
                    <div className="rounded-lg border border-[#E6E0D5] bg-[#FAF9F6] p-4 dark:border-[#48443A] dark:bg-[#191815]">

                      <p className="mb-4 text-[10px] font-semibold uppercase tracking-[0.15em] text-[#827B6F] dark:text-[#AAA397]">
                        Output Summary
                      </p>

                      <div className="space-y-3 text-xs">

                        <div className="flex justify-between gap-3">
                          <span className="text-[#777166] dark:text-[#AAA397]">
                            Original size
                          </span>
                          <span className="font-semibold text-[#302E29] dark:text-[#E8E2D7]">
                            {formatBytes(outputInfo.originalBytes)}
                          </span>
                        </div>

                        <div className="flex justify-between gap-3">
                          <span className="text-[#777166] dark:text-[#AAA397]">
                            Output size
                          </span>
                          <span className="font-semibold text-[#302E29] dark:text-[#E8E2D7]">
                            {formatBytes(outputInfo.outputBytes)}
                          </span>
                        </div>

                        <div className="flex justify-between gap-3">
                          <span className="text-[#777166] dark:text-[#AAA397]">
                            Final dimensions
                          </span>
                          <span className="font-semibold text-[#302E29] dark:text-[#E8E2D7]">
                            {outputInfo.width} × {outputInfo.height}
                          </span>
                        </div>

                        {outputInfo.qualityUsed !== null && (
                          <div className="flex justify-between gap-3">
                            <span className="text-[#777166] dark:text-[#AAA397]">
                              Image quality
                            </span>
                            <span className="font-semibold text-[#302E29] dark:text-[#E8E2D7]">
                              {outputInfo.qualityUsed}%
                            </span>
                          </div>
                        )}

                      </div>

                      <div className="mt-4 border-t border-[#E6E0D5] pt-4 dark:border-[#48443A]">
                        {outputInfo.isSmaller ? (
                          <p className="font-semibold text-green-600 dark:text-green-400">
                            Saved {outputInfo.percentage}% file size
                          </p>
                        ) : (
                          <p className="font-semibold text-amber-600 dark:text-amber-400">
                            Output is {outputInfo.percentage}% larger
                          </p>
                        )}
                      </div>

                      {mode === "target" && (
                        <div className="mt-3 border-t border-[#E6E0D5] pt-3 dark:border-[#48443A]">
                          {outputInfo.targetAchieved ? (
                            <p className="font-semibold text-green-600 dark:text-green-400">
                              Target size achieved!
                            </p>
                          ) : (
                            <p className="font-semibold text-amber-600 dark:text-amber-400">
                              Target could not be reached. This is the smallest result found.
                            </p>
                          )}

                          <p className="mt-1 text-xs text-[#777166] dark:text-[#AAA397]">
                            Target: {formatBytes(outputInfo.targetBytes)}
                          </p>
                        </div>
                      )}

                    </div>
                  )}

                </div>
              )}

            </div>
          </aside>

        </div>

        {/* Error Message */}
        {error && (
          <div
            role="alert"
            className="mt-6 flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700 dark:border-red-900 dark:bg-red-950/30 dark:text-red-400"
          >
            <AlertCircle size={18} className="mt-0.5 shrink-0" aria-hidden="true" />
            <p>{error}</p>
          </div>
        )}

        {/* Processing Status */}
        {loading && (
          <p
            role="status"
            aria-live="polite"
            className="mt-5 text-center text-sm font-medium text-[#927039] dark:text-[#D4B778]"
          >
            {mode === "target"
              ? "Optimizing image quality and dimensions. Please wait..."
              : "Please wait while your image is being processed."}
          </p>
        )}

        {/* Footer Note */}
        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-[#DED8CC] pt-6 sm:flex-row dark:border-[#3B3830]">

          <div className="flex items-center gap-2 text-xs text-[#827B6F] dark:text-[#AAA397]">
            <ImageIcon size={15} aria-hidden="true" />
            <span>Your images are processed directly in your browser.</span>
          </div>

          <p className="text-[9px] font-semibold uppercase tracking-[0.2em] text-[#A18A60] dark:text-[#BBA16E]">
            REALIMAGE TOOLS
          </p>

        </div>

      </div>
    </section>
  );
}
