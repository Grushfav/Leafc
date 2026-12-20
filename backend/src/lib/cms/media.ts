import { randomUUID } from "node:crypto";
import { mkdirSync } from "node:fs";
import path from "node:path";
import type { NextFunction, Request, Response } from "express";
import multer from "multer";
import {
  absoluteLocalUploadUrl,
  storeUploadedFile,
} from "../object-storage.js";
import { MAX_CMS_VIDEO_BYTES } from "./video.js";

export const CMS_MEDIA_DIR = path.join(process.cwd(), "uploads", "cms");
export const CMS_MEDIA_PUBLIC_PREFIX = "/uploads/cms/";
export const MAX_CMS_MEDIA_BYTES = 5 * 1024 * 1024;

const MIME_TO_EXT: Record<string, string> = {
  "image/jpeg": ".jpg",
  "image/png": ".png",
  "image/webp": ".webp",
  "video/mp4": ".mp4",
  "video/webm": ".webm",
  "video/quicktime": ".mov",
};

mkdirSync(CMS_MEDIA_DIR, { recursive: true });

const storage = multer.diskStorage({
  destination: (_req, _file, cb) => {
    mkdirSync(CMS_MEDIA_DIR, { recursive: true });
    cb(null, CMS_MEDIA_DIR);
  },
  filename: (_req, file, cb) => {
    const ext = MIME_TO_EXT[file.mimetype] ?? "";
    cb(null, `${randomUUID()}${ext}`);
  },
});

const upload = multer({
  storage,
  limits: { fileSize: MAX_CMS_VIDEO_BYTES, files: 1 },
  fileFilter: (_req, file, cb) => {
    if (MIME_TO_EXT[file.mimetype]) {
      cb(null, true);
      return;
    }
    cb(new Error("INVALID_CMS_MEDIA_TYPE"));
  },
});

export function parseCmsMediaUpload(
  req: Request,
  res: Response,
  next: NextFunction,
) {
  upload.single("file")(req, res, (err: unknown) => {
    if (!err) {
      next();
      return;
    }
    if (err instanceof multer.MulterError && err.code === "LIMIT_FILE_SIZE") {
      res.status(400).json({
        error: "File is too large. Images max 5MB, videos max 80MB.",
      });
      return;
    }
    if (err instanceof Error && err.message === "INVALID_CMS_MEDIA_TYPE") {
      res.status(400).json({
        error: "Use a JPEG, PNG, WebP image, or an MP4/WebM video.",
      });
      return;
    }
    console.error("CMS media upload failed:", err);
    res.status(400).json({ error: "Unable to upload that file." });
  });
}

export function cmsMediaPublicUrl(filename: string) {
  return absoluteLocalUploadUrl(`${CMS_MEDIA_PUBLIC_PREFIX}${filename}`);
}

export function cmsMediaObjectKey(filename: string) {
  return `cms/${filename}`;
}

export async function persistCmsMediaUpload(file: Express.Multer.File) {
  return storeUploadedFile({
    localPath: file.path,
    key: cmsMediaObjectKey(file.filename),
    contentType: file.mimetype,
    localPublicUrl: cmsMediaPublicUrl(file.filename),
  });
}

export function isCmsImageMime(mime: string): boolean {
  return mime === "image/jpeg" || mime === "image/png" || mime === "image/webp";
}
