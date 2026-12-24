export const GALLERY_VIDEO_MAX_SECONDS = 180;
export const GALLERY_VIDEO_MAX_BYTES = 80 * 1024 * 1024;
export const GALLERY_IMAGE_ACCEPT = "image/jpeg,image/png,image/webp";
export const GALLERY_MEDIA_ACCEPT =
  "image/jpeg,image/png,image/webp,video/mp4,video/webm,video/quicktime,.mp4,.webm,.mov";
/** Homepage carousel card is landscape 16:9; gallery stills are cropped to this before upload. */
export const GALLERY_IMAGE_ASPECT = 16 / 9;
export const GALLERY_IMAGE_MAX_WIDTH = 1920;

export function coverCropRect(
  sourceWidth: number,
  sourceHeight: number,
  aspect = GALLERY_IMAGE_ASPECT,
): { sx: number; sy: number; sw: number; sh: number } {
  if (sourceWidth <= 0 || sourceHeight <= 0 || aspect <= 0) {
    return { sx: 0, sy: 0, sw: Math.max(0, sourceWidth), sh: Math.max(0, sourceHeight) };
  }
  const sourceAspect = sourceWidth / sourceHeight;
  if (sourceAspect > aspect) {
    const sw = sourceHeight * aspect;
    return { sx: (sourceWidth - sw) / 2, sy: 0, sw, sh: sourceHeight };
  }
  const sh = sourceWidth / aspect;
  return { sx: 0, sy: (sourceHeight - sh) / 2, sw: sourceWidth, sh };
}

export function isGalleryVideoFile(file: File): boolean {
  if (file.type.startsWith("video/")) return true;
  return /\.(mp4|webm|mov)$/i.test(file.name);
}

export function isGalleryImageFile(file: File): boolean {
  if (file.type.startsWith("image/")) return true;
  return /\.(jpe?g|png|webp)$/i.test(file.name);
}

export async function readLocalVideoDuration(file: File): Promise<number> {
  const url = URL.createObjectURL(file);
  try {
    const video = document.createElement("video");
    video.preload = "metadata";
    video.src = url;
    await new Promise<void>((resolve, reject) => {
      video.onloadedmetadata = () => resolve();
      video.onerror = () => reject(new Error("Could not read that video."));
    });
    if (!Number.isFinite(video.duration) || video.duration <= 0) {
      throw new Error("Could not read that video.");
    }
    return video.duration;
  } finally {
    URL.revokeObjectURL(url);
  }
}

export async function captureVideoPoster(file: File): Promise<File | null> {
  const url = URL.createObjectURL(file);
  try {
    const video = document.createElement("video");
    video.preload = "auto";
    video.muted = true;
    video.playsInline = true;
    video.src = url;
    await new Promise<void>((resolve, reject) => {
      video.onloadeddata = () => resolve();
      video.onerror = () => reject(new Error("Could not read that video."));
    });
    const seekTo = Math.min(0.2, Math.max(0, (video.duration || 1) / 10));
    if (seekTo > 0) {
      await new Promise<void>((resolve) => {
        video.onseeked = () => resolve();
        video.currentTime = seekTo;
      });
    }
    const width = video.videoWidth || 1280;
    const height = video.videoHeight || 720;
    const crop = coverCropRect(width, height);
    const outWidth = Math.min(GALLERY_IMAGE_MAX_WIDTH, Math.round(crop.sw));
    const outHeight = Math.max(1, Math.round(outWidth / GALLERY_IMAGE_ASPECT));
    const canvas = document.createElement("canvas");
    canvas.width = outWidth;
    canvas.height = outHeight;
    const ctx = canvas.getContext("2d");
    if (!ctx) return null;
    ctx.drawImage(
      video,
      crop.sx,
      crop.sy,
      crop.sw,
      crop.sh,
      0,
      0,
      outWidth,
      outHeight,
    );
    const blob = await new Promise<Blob | null>((resolve) =>
      canvas.toBlob(resolve, "image/jpeg", 0.82),
    );
    if (!blob) return null;
    return new File([blob], "gallery-poster.jpg", { type: "image/jpeg" });
  } catch {
    return null;
  } finally {
    URL.revokeObjectURL(url);
  }
}

export async function cropGalleryImageFile(file: File): Promise<File> {
  try {
    const bitmap = await createImageBitmap(file);
    try {
      const crop = coverCropRect(bitmap.width, bitmap.height);
      const outWidth = Math.min(GALLERY_IMAGE_MAX_WIDTH, Math.round(crop.sw));
      const outHeight = Math.max(1, Math.round(outWidth / GALLERY_IMAGE_ASPECT));
      const canvas = document.createElement("canvas");
      canvas.width = outWidth;
      canvas.height = outHeight;
      const ctx = canvas.getContext("2d");
      if (!ctx) return file;
      ctx.drawImage(
        bitmap,
        crop.sx,
        crop.sy,
        crop.sw,
        crop.sh,
        0,
        0,
        outWidth,
        outHeight,
      );
      const blob = await new Promise<Blob | null>((resolve) =>
        canvas.toBlob(resolve, "image/jpeg", 0.9),
      );
      if (!blob) return file;
      const base = file.name.replace(/\.[^.]+$/, "") || "gallery";
      return new File([blob], `${base}.jpg`, { type: "image/jpeg" });
    } finally {
      bitmap.close();
    }
  } catch {
    return file;
  }
}
