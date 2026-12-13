import { Router } from "express";
import { and, desc, eq, inArray } from "drizzle-orm";
import { alias } from "drizzle-orm/pg-core";
import { serviceInquiries, users } from "../db/schema.js";
import { db } from "../db/index.js";
import { sendInquiryEmails } from "../lib/inquiry-mail.js";
import {
  isStaffRole,
  requireAuth,
  requireStaff,
  STAFF_ROLES,
} from "../middleware/auth.js";

export const inquiriesRouter = Router();

const CLIENT_TYPES = ["private", "corporate", "government", "ngo"] as const;
const SERVICE_INTERESTS = [
  "consultancy",
  "operations",
  "training",
  "polygraph",
  "multiple",
  "unsure",
] as const;

type ClientType = (typeof CLIENT_TYPES)[number];
type ServiceInterest = (typeof SERVICE_INTERESTS)[number];

interface InquiryBody {
  fullName?: string;
  email?: string;
  phone?: string;
  organization?: string;
  clientType?: string;
  serviceInterest?: string;
  message?: string;
}

function isNonEmptyString(value: unknown): value is string {
  return typeof value === "string" && value.trim().length > 0;
}

function isValidEmail(value: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

function createReferenceNumber(): string {
  const stamp = Date.now().toString(36).toUpperCase();
  const suffix = Math.random().toString(36).slice(2, 6).toUpperCase();
  return `INQ-${stamp}-${suffix}`;
}

function validateInquiry(body: InquiryBody) {
  const errors: Record<string, string> = {};

  if (!isNonEmptyString(body.fullName)) {
    errors.fullName = "Full name is required.";
  }

  if (!isNonEmptyString(body.email)) {
    errors.email = "Email is required.";
  } else if (!isValidEmail(body.email.trim())) {
    errors.email = "Enter a valid email address.";
  }

  if (!isNonEmptyString(body.clientType)) {
    errors.clientType = "Select who you are enquiring on behalf of.";
  } else if (!CLIENT_TYPES.includes(body.clientType as ClientType)) {
    errors.clientType = "Invalid client type.";
  }

  if (!isNonEmptyString(body.serviceInterest)) {
    errors.serviceInterest = "Select a service of interest.";
  } else if (
    !SERVICE_INTERESTS.includes(body.serviceInterest as ServiceInterest)
  ) {
    errors.serviceInterest = "Invalid service selection.";
  }

  if (!isNonEmptyString(body.message)) {
    errors.message = "Please describe your needs.";
  } else if (body.message.trim().length < 20) {
    errors.message = "Please provide at least 20 characters.";
  }

  if (body.phone !== undefined && body.phone !== "" && typeof body.phone !== "string") {
    errors.phone = "Invalid phone number.";
  }

  if (
    body.organization !== undefined &&
    body.organization !== "" &&
    typeof body.organization !== "string"
  ) {
    errors.organization = "Invalid organisation name.";
  }

  return errors;
}

inquiriesRouter.post("/", async (req, res) => {
  const body = req.body as InquiryBody;
  const errors = validateInquiry(body);

  if (Object.keys(errors).length > 0) {
    res.status(400).json({ error: "Validation failed", fields: errors });
    return;
  }

  const referenceNumber = createReferenceNumber();

  try {
    const [inquiry] = await db
      .insert(serviceInquiries)
      .values({
        referenceNumber,
        fullName: body.fullName!.trim(),
        email: body.email!.trim().toLowerCase(),
        phone: body.phone?.trim() || null,
        organization: body.organization?.trim() || null,
        clientType: body.clientType as ClientType,
        serviceInterest: body.serviceInterest as ServiceInterest,
        message: body.message!.trim(),
      })
      .returning({
        referenceNumber: serviceInquiries.referenceNumber,
        createdAt: serviceInquiries.createdAt,
      });

    try {
      await sendInquiryEmails({
        referenceNumber: inquiry.referenceNumber,
        fullName: body.fullName!.trim(),
        email: body.email!.trim().toLowerCase(),
        phone: body.phone?.trim() || null,
        organization: body.organization?.trim() || null,
        clientType: body.clientType as ClientType,
        serviceInterest: body.serviceInterest as ServiceInterest,
        message: body.message!.trim(),
      });
    } catch (error) {
      console.error("Failed to send inquiry email:", error);
    }

    res.status(201).json({
      message: "Inquiry submitted successfully.",
      referenceNumber: inquiry.referenceNumber,
      submittedAt: inquiry.createdAt,
    });
  } catch (error) {
    console.error("Failed to create service inquiry:", error);
    res.status(500).json({
      error: "Unable to submit inquiry right now. Please try again shortly.",
    });
  }
});

const assignee = alias(users, "inquiry_assignee");

const inquiryColumns = {
  id: serviceInquiries.id,
  referenceNumber: serviceInquiries.referenceNumber,
  fullName: serviceInquiries.fullName,
  email: serviceInquiries.email,
  phone: serviceInquiries.phone,
  organization: serviceInquiries.organization,
  clientType: serviceInquiries.clientType,
  serviceInterest: serviceInquiries.serviceInterest,
  message: serviceInquiries.message,
  status: serviceInquiries.status,
  assignedToId: serviceInquiries.assignedToId,
  assignedToName: assignee.name,
  assignedToEmail: assignee.email,
  createdAt: serviceInquiries.createdAt,
} as const;

function parseId(value: string | string[] | undefined): number | null {
  const raw = Array.isArray(value) ? value[0] : value;
  if (!raw) return null;
  const id = Number(raw);
  return Number.isInteger(id) && id > 0 ? id : null;
}

inquiriesRouter.get("/", requireAuth, async (req, res) => {
  try {
    const base = db
      .select(inquiryColumns)
      .from(serviceInquiries)
      .leftJoin(assignee, eq(assignee.id, serviceInquiries.assignedToId));

    const rows = isStaffRole(req.auth!.role)
      ? await base.orderBy(desc(serviceInquiries.createdAt)).limit(50)
      : await base
          .where(eq(serviceInquiries.email, req.auth!.email))
          .orderBy(desc(serviceInquiries.createdAt))
          .limit(50);

    res.json({ inquiries: rows });
  } catch (error) {
    console.error("Failed to list inquiries:", error);
    res.status(500).json({ error: "Unable to load inquiries." });
  }
});

inquiriesRouter.get("/members", requireAuth, requireStaff, async (_req, res) => {
  try {
    const members = await db
      .select({
        id: users.id,
        name: users.name,
        email: users.email,
        role: users.role,
      })
      .from(users)
      .where(
        and(inArray(users.role, [...STAFF_ROLES]), eq(users.isActive, true)),
      )
      .orderBy(users.name);

    res.json({ members });
  } catch (error) {
    console.error("Failed to list inquiry members:", error);
    res.status(500).json({ error: "Unable to load members." });
  }
});

inquiriesRouter.patch(
  "/:id/assign",
  requireAuth,
  requireStaff,
  async (req, res) => {
    const id = parseId(req.params.id);
    if (!id) {
      res.status(400).json({ error: "Invalid inquiry id." });
      return;
    }

    const raw = (req.body as { assignedToId?: unknown }).assignedToId;
    const assignedToId =
      raw === null || raw === "" || raw === undefined ? null : Number(raw);

    if (assignedToId !== null && (!Number.isInteger(assignedToId) || assignedToId <= 0)) {
      res.status(400).json({ error: "Select a valid member." });
      return;
    }

    try {
      const [existing] = await db
        .select({ id: serviceInquiries.id })
        .from(serviceInquiries)
        .where(eq(serviceInquiries.id, id))
        .limit(1);

      if (!existing) {
        res.status(404).json({ error: "Inquiry not found." });
        return;
      }

      if (assignedToId !== null) {
        const [member] = await db
          .select({
            id: users.id,
            isActive: users.isActive,
            role: users.role,
          })
          .from(users)
          .where(eq(users.id, assignedToId))
          .limit(1);

        if (!member || !member.isActive || !isStaffRole(member.role)) {
          res.status(400).json({ error: "Select an active LEAF-C member." });
          return;
        }
      }

      await db
        .update(serviceInquiries)
        .set({ assignedToId })
        .where(eq(serviceInquiries.id, id));

      const [inquiry] = await db
        .select(inquiryColumns)
        .from(serviceInquiries)
        .leftJoin(assignee, eq(assignee.id, serviceInquiries.assignedToId))
        .where(eq(serviceInquiries.id, id))
        .limit(1);

      res.json({ inquiry });
    } catch (error) {
      console.error("Failed to assign inquiry:", error);
      res.status(500).json({ error: "Unable to assign the inquiry." });
    }
  },
);
