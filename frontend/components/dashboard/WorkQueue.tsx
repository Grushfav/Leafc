import { useEffect, useId, useState, type ReactNode } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { LogoLoader } from "@/components/ui/LogoLoader";
import { Select } from "@/components/ui/Select";
import { cn } from "@/lib/utils";

interface WorkQueueEmpty {
  message: string;
  actionHref?: string;
  actionLabel?: string;
}

interface WorkQueueProps {
  id?: string;
  eyebrow?: string;
  title: string;
  description: string;
  viewAllHref?: string;
  viewAllLabel?: string;
  loading?: boolean;
  loadingLabel?: string;
  empty?: WorkQueueEmpty | null;
  columns?: string[];
  columnClassName?: string;
  headerAction?: ReactNode;
  children?: ReactNode;
}

export function WorkQueue({
  id,
  eyebrow = "Queue",
  title,
  description,
  viewAllHref,
  viewAllLabel = "View all",
  loading = false,
  loadingLabel = "Loading…",
  empty,
  columns,
  columnClassName,
  headerAction,
  children,
}: WorkQueueProps) {
  return (
    <section
      id={id}
      className={cn(
        "overflow-hidden rounded-3xl border border-border-subtle bg-surface shadow-card",
        id && "scroll-mt-24",
      )}
    >
      <header className="flex flex-wrap items-start justify-between gap-3 px-5 py-4 sm:px-6">
        <div className="min-w-0">
          <p className="font-heading text-[0.6875rem] font-semibold uppercase tracking-[0.14em] text-brand-navy">
            {eyebrow}
          </p>
          <h2 className="mt-1 font-heading text-lg font-semibold text-heading">
            {title}
          </h2>
          <div className="section-divider-duo mt-2" aria-hidden />
          <p className="mt-2 text-sm text-muted-foreground">{description}</p>
        </div>
        {headerAction || viewAllHref ? (
          <div className="flex shrink-0 flex-wrap items-center gap-3">
            {headerAction}
            {viewAllHref ? (
              <Link
                href={viewAllHref}
                className="font-heading text-sm font-semibold text-brand-orange hover:underline"
              >
                {viewAllLabel}
              </Link>
            ) : null}
          </div>
        ) : null}
      </header>

      {columns && !loading && !empty ? (
        <div
          className={cn(
            "hidden border-t border-border-subtle bg-warm-cream/60 px-5 py-2 font-heading text-[0.6875rem] font-semibold uppercase tracking-[0.12em] text-muted-foreground sm:px-6 lg:grid",
            columnClassName,
          )}
        >
          {columns.map((column, index) => (
            <span
              key={column}
              className={index === columns.length - 1 ? "text-right" : undefined}
            >
              {column}
            </span>
          ))}
        </div>
      ) : null}

      <div className="border-t border-border-subtle">
        {loading ? (
          <div className="px-5 py-8 sm:px-6">
            <LogoLoader label={loadingLabel} size={64} />
          </div>
        ) : empty ? (
          <div className="px-5 py-8 sm:px-6">
            <p className="text-sm text-muted-foreground">{empty.message}</p>
            {empty.actionHref && empty.actionLabel ? (
              <Link
                href={empty.actionHref}
                className="mt-3 inline-block font-heading text-sm font-semibold text-brand-orange hover:underline"
              >
                {empty.actionLabel}
              </Link>
            ) : null}
          </div>
        ) : (
          <ul>{children}</ul>
        )}
      </div>
    </section>
  );
}

interface QueueRowShellProps {
  href?: string;
  onOpen?: () => void;
  overlay?: ReactNode;
  className?: string;
  children: ReactNode;
}

function QueueRowShell({
  href,
  onOpen,
  overlay,
  className,
  children,
}: QueueRowShellProps) {
  const rowClass = cn(
    "grid items-start gap-2 border-b border-border-subtle px-5 py-3.5 last:border-b-0 sm:px-6 sm:gap-3",
    (href || onOpen) && "transition-colors duration-150 hover:bg-warm-cream/80",
    className,
  );

  if (href) {
    return (
      <li>
        <Link href={href} className={rowClass}>
          {children}
        </Link>
        {overlay}
      </li>
    );
  }

  if (onOpen) {
    return (
      <li>
        <button
          type="button"
          onClick={onOpen}
          className={cn(rowClass, "w-full text-left")}
        >
          {children}
        </button>
        {overlay}
      </li>
    );
  }

  return (
    <li className={rowClass}>
      {children}
      {overlay}
    </li>
  );
}

interface CaseQueueRowProps {
  href: string;
  reference: string;
  title: string;
  meta: string;
  status: ReactNode;
  date: string;
}

export function CaseQueueRow({
  href,
  reference,
  title,
  meta,
  status,
  date,
}: CaseQueueRowProps) {
  return (
    <QueueRowShell
      href={href}
      className="lg:grid-cols-[7.25rem_minmax(0,1fr)_auto_5.75rem] lg:items-center"
    >
      <p className="font-mono text-xs text-muted-foreground">{reference}</p>
      <div className="min-w-0">
        <p className="truncate font-heading text-sm font-semibold text-heading">
          {title}
        </p>
        <p className="mt-0.5 truncate text-xs text-muted-foreground">{meta}</p>
      </div>
      <div className="flex flex-wrap items-center gap-2">
        {status}
        <span className="text-xs text-muted-foreground lg:hidden">{date}</span>
      </div>
      <p className="hidden text-right text-xs text-muted-foreground lg:block">
        {date}
      </p>
    </QueueRowShell>
  );
}

interface SessionQueueRowProps {
  title: string;
  meta: string;
  status: ReactNode;
}

export function NewsletterQueueRow({
  email,
  status,
  signedUp,
  confirmed,
}: {
  email: string;
  status: ReactNode;
  signedUp: string;
  confirmed: string;
}) {
  return (
    <QueueRowShell className="lg:grid-cols-[minmax(0,1.6fr)_8.5rem_7.5rem_7.5rem] lg:items-center">
      <p className="truncate font-heading text-sm font-semibold text-heading">
        {email}
      </p>
      <div className="flex flex-wrap items-center gap-2">{status}</div>
      <p className="text-xs text-muted-foreground">{signedUp}</p>
      <p className="hidden text-right text-xs text-muted-foreground lg:block">
        {confirmed}
      </p>
    </QueueRowShell>
  );
}

export function SessionQueueRow({ title, meta, status }: SessionQueueRowProps) {
  return (
    <QueueRowShell className="lg:grid-cols-[minmax(0,1fr)_auto] lg:items-center">
      <div className="min-w-0">
        <p className="truncate font-heading text-sm font-semibold text-heading">
          {title}
        </p>
        <p className="mt-0.5 truncate text-xs text-muted-foreground">{meta}</p>
      </div>
      <div className="flex shrink-0 flex-wrap items-center justify-end gap-1.5">
        {status}
      </div>
    </QueueRowShell>
  );
}

interface InquiryMemberOption {
  id: number;
  name: string;
  email: string;
}

interface InquiryQueueRowProps {
  reference: string;
  title: string;
  email?: string | null;
  phone?: string | null;
  organization?: string | null;
  clientType: string;
  service: string;
  message?: string | null;
  assignedToId?: number | null;
  assignedToName?: string | null;
  status: ReactNode;
  statusLabel: string;
  date: string;
  members?: InquiryMemberOption[];
  canAssign?: boolean;
  assigning?: boolean;
  assignError?: string | null;
  onAssign?: (assignedToId: number | null) => void;
}

export function InquiryQueueRow({
  reference,
  title,
  email,
  phone,
  organization,
  clientType,
  service,
  message,
  assignedToId,
  assignedToName,
  status,
  statusLabel,
  date,
  members,
  canAssign,
  assigning,
  assignError,
  onAssign,
}: InquiryQueueRowProps) {
  const [open, setOpen] = useState(false);
  const emailText = email?.trim() || null;
  const phoneText = phone?.trim() || null;
  const assignee = assignedToName?.trim() || null;

  return (
    <QueueRowShell
      onOpen={() => setOpen(true)}
      className="lg:grid-cols-[7.25rem_minmax(0,1.1fr)_minmax(0,1fr)_auto_6.5rem] lg:items-center"
      overlay={
        open ? (
          <InquiryDetailDialog
            reference={reference}
            title={title}
            email={emailText}
            phone={phoneText}
            organization={organization?.trim() || null}
            clientType={clientType}
            service={service}
            message={message?.trim() || null}
            assignedToId={assignedToId ?? null}
            assignedToName={assignee}
            status={status}
            statusLabel={statusLabel}
            date={date}
            members={members}
            canAssign={canAssign}
            assigning={assigning}
            assignError={assignError}
            onAssign={onAssign}
            onClose={() => setOpen(false)}
          />
        ) : null
      }
    >
      <p className="font-mono text-xs text-muted-foreground">{reference}</p>
      <div className="min-w-0">
        <p className="truncate font-heading text-sm font-semibold text-heading">
          {title}
        </p>
        {emailText || phoneText ? (
          <div className="mt-0.5 space-y-0.5 text-xs text-muted-foreground">
            {emailText ? (
              <p className="truncate" title={emailText}>
                {emailText}
              </p>
            ) : null}
            {phoneText ? (
              <p className="truncate" title={phoneText}>
                {phoneText}
              </p>
            ) : null}
          </div>
        ) : null}
      </div>
        <div className="min-w-0">
          <p className="truncate text-sm text-muted-foreground">{service}</p>
          {assignee ? (
            <p className="mt-0.5 truncate text-xs text-heading">
              Assigned to {assignee}
            </p>
          ) : canAssign ? (
            <p className="mt-0.5 truncate text-xs text-muted-foreground">
              Unassigned
            </p>
          ) : null}
        </div>
      <div className="flex flex-wrap items-center gap-2">
        {status}
        <span className="text-xs text-muted-foreground lg:hidden">{date}</span>
      </div>
      <p className="hidden text-right text-xs text-muted-foreground lg:block">
        {date}
      </p>
    </QueueRowShell>
  );
}

function InquiryDetailDialog({
  reference,
  title,
  email,
  phone,
  organization,
  clientType,
  service,
  message,
  assignedToId,
  assignedToName,
  status,
  statusLabel,
  date,
  members,
  canAssign,
  assigning,
  assignError,
  onAssign,
  onClose,
}: {
  reference: string;
  title: string;
  email: string | null;
  phone: string | null;
  organization: string | null;
  clientType: string;
  service: string;
  message: string | null;
  assignedToId: number | null;
  assignedToName: string | null;
  status: ReactNode;
  statusLabel: string;
  date: string;
  members?: InquiryMemberOption[];
  canAssign?: boolean;
  assigning?: boolean;
  assignError?: string | null;
  onAssign?: (assignedToId: number | null) => void;
  onClose: () => void;
}) {
  const titleId = useId();
  const [memberId, setMemberId] = useState(
    assignedToId ? String(assignedToId) : "",
  );

  useEffect(() => {
    setMemberId(assignedToId ? String(assignedToId) : "");
  }, [assignedToId]);

  useEffect(() => {
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    function onKeyDown(event: globalThis.KeyboardEvent) {
      if (event.key === "Escape") onClose();
    }

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-[80] flex items-end justify-center bg-charcoal/55 p-4 sm:items-center"
      role="dialog"
      aria-modal="true"
      aria-labelledby={titleId}
      onClick={onClose}
    >
      <div
        className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl border border-border-subtle bg-surface shadow-xl"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="p-5 sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="font-mono text-[11px] font-semibold tracking-wide text-brand-gold-ink">
              {reference}
            </p>
            <div className="flex items-center gap-2">
              {status}
              <span className="sr-only">{statusLabel}</span>
            </div>
          </div>
          <h2
            id={titleId}
            className="mt-2 font-heading text-xl font-semibold leading-snug text-brand-navy sm:text-2xl"
          >
            {title}
          </h2>
          <p className="mt-1 text-xs text-muted-foreground">Submitted {date}</p>

          <dl className="mt-5 grid gap-3 text-sm sm:grid-cols-2">
            <InquiryDetailField label="Service" value={service} />
            <InquiryDetailField label="Enquiring as" value={clientType} />
            <InquiryDetailField
              label="Email"
              value={
                email ? (
                  <a href={`mailto:${email}`} className="break-all text-brand-navy hover:underline">
                    {email}
                  </a>
                ) : null
              }
            />
            <InquiryDetailField
              label="Phone"
              value={
                phone ? (
                  <a href={`tel:${phone.replace(/\s+/g, "")}`} className="text-brand-navy hover:underline">
                    {phone}
                  </a>
                ) : null
              }
            />
            <InquiryDetailField
              label="Organization"
              value={organization}
              className="sm:col-span-2"
            />
            {assignedToName && !canAssign ? (
              <InquiryDetailField
                label="Assigned to"
                value={assignedToName}
                className="sm:col-span-2"
              />
            ) : null}
          </dl>

          <div className="mt-5">
            <p className="font-heading text-[0.6875rem] font-semibold uppercase tracking-[0.12em] text-muted-foreground">
              Notes
            </p>
            {message ? (
              <p className="mt-2 whitespace-pre-wrap rounded-xl border border-border-subtle bg-warm-cream/50 px-4 py-3 text-sm leading-relaxed text-heading">
                {message}
              </p>
            ) : (
              <p className="mt-2 text-sm text-muted-foreground">No notes were provided.</p>
            )}
          </div>

          {canAssign && onAssign ? (
            <div className="mt-5 space-y-3">
              <Select
                label="Assign to member"
                value={memberId}
                onChange={(event) => setMemberId(event.target.value)}
                options={[
                  { value: "", label: "Unassigned" },
                  ...(members ?? []).map((member) => ({
                    value: String(member.id),
                    label: `${member.name} · ${member.email}`,
                  })),
                ]}
              />
              {assignError ? (
                <p className="text-sm text-error" role="alert">
                  {assignError}
                </p>
              ) : null}
              <Button
                type="button"
                variant="accent"
                size="md"
                disabled={assigning}
                onClick={() =>
                  onAssign(memberId ? Number(memberId) : null)
                }
              >
                {assigning ? "Saving…" : "Save assignment"}
              </Button>
            </div>
          ) : null}

          <div className="mt-6">
            <Button type="button" variant="outline" size="md" onClick={onClose}>
              Close
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}

function InquiryDetailField({
  label,
  value,
  className,
}: {
  label: string;
  value: ReactNode;
  className?: string;
}) {
  if (!value) return null;
  return (
    <div className={className}>
      <dt className="font-heading text-[0.6875rem] font-semibold uppercase tracking-[0.12em] text-muted-foreground">
        {label}
      </dt>
      <dd className="mt-1 text-heading">{value}</dd>
    </div>
  );
}
