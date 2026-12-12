import "dotenv/config";
import path from "node:path";
import { mkdirSync } from "node:fs";
import cors from "cors";
import express from "express";
import { healthRouter } from "./routes/health.js";
import { inquiriesRouter } from "./routes/inquiries.js";
import {
  newsletterAdminRouter,
  newsletterRouter,
} from "./routes/newsletter.js";
import {
  divisionAdminRouter,
  divisionPublicRouter,
} from "./routes/divisions.js";
import { authRouter } from "./routes/auth.js";
import { dashboardRouter } from "./routes/dashboard.js";
import { casesRouter } from "./routes/cases.js";
import { trainingRouter } from "./routes/training.js";
import {
  academyAdminRouter,
  academyPageAdminRouter,
  academyPublicRouter,
} from "./routes/academy.js";
import {
  insightsAdminRouter,
  insightsPageAdminRouter,
  insightsPublicRouter,
} from "./routes/insights.js";
import { cmsAdminRouter, cmsPublicRouter } from "./routes/cms.js";
import { usersAdminRouter } from "./routes/users.js";

if (!process.env.JWT_SECRET) {
  throw new Error("JWT_SECRET environment variable is required");
}

const app = express();
const port = Number(process.env.PORT) || 4000;
const uploadsRoot = path.join(process.cwd(), "uploads");

function parseOrigins(value: string | undefined): string[] {
  return (value ?? "")
    .split(",")
    .map((origin) => origin.trim().replace(/\/$/, ""))
    .filter(Boolean);
}

const allowedOrigins = new Set([
  "http://localhost:3000",
  "https://leafc.co",
  "https://www.leafc.co",
  ...parseOrigins(process.env.FRONTEND_ORIGIN),
]);

mkdirSync(path.join(uploadsRoot, "avatars"), { recursive: true });
mkdirSync(path.join(uploadsRoot, "cms"), { recursive: true });

app.use(
  cors({
    origin(origin, callback) {
      if (!origin || allowedOrigins.has(origin)) {
        callback(null, true);
        return;
      }
      callback(null, false);
    },
  }),
);
app.use(express.json());
// CMS/avatar files use unique names (UUID), so long-lived browser cache is safe.
app.use(
  "/uploads",
  express.static(uploadsRoot, {
    maxAge: "365d",
    immutable: true,
    etag: true,
    lastModified: true,
    setHeaders(res, filePath) {
      if (/\.(jpe?g|png|webp|gif|svg|ico|avif)$/i.test(filePath)) {
        res.setHeader("Cache-Control", "public, max-age=31536000, immutable");
      }
    },
  }),
);

app.get("/", (_req, res) => {
  res.json({ message: "Leafc API" });
});

app.use("/health", healthRouter);
app.use("/auth", authRouter);
app.use("/inquiries", inquiriesRouter);
app.use("/newsletter", newsletterRouter);
app.use("/admin/newsletter", newsletterAdminRouter);
app.use("/divisions", divisionPublicRouter);
app.use("/admin/divisions", divisionAdminRouter);
app.use("/dashboard", dashboardRouter);
app.use("/cases", casesRouter);
app.use("/training", trainingRouter);
app.use("/insights", insightsPublicRouter);
app.use("/admin/insights", insightsPageAdminRouter);
app.use("/admin/insights", insightsAdminRouter);
app.use("/academy/courses", academyPublicRouter);
app.use("/admin/academy/courses", academyAdminRouter);
app.use("/admin/academy", academyPageAdminRouter);
app.use("/cms", cmsPublicRouter);
app.use("/admin/cms", cmsAdminRouter);
app.use("/admin/users", usersAdminRouter);

app.listen(port, () => {
  console.log(`API listening on http://localhost:${port}`);
});
