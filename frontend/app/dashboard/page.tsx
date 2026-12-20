"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { OverviewIdentity } from "@/components/dashboard/OverviewIdentity";
import {
  KpiCallout,
  KpiMetric,
  OverviewKpiGrid,
} from "@/components/dashboard/OverviewKpi";
import {
  formatCompactDate,
  clientTypeLabel,
  inquiryStatusBadgeVariant,
  inquiryStatusLabel,
  newsletterStatusBadgeVariant,
  newsletterStatusLabel,
  serviceInterestLabel,
} from "@/components/dashboard/format";
import {
  InquiryQueueRow,
  NewsletterQueueRow,
  WorkQueue,
} from "@/components/dashboard/WorkQueue";
import { DashboardShell } from "@/components/layout/DashboardShell";
import { Badge } from "@/components/ui/Badge";
import { PageLoader } from "@/components/ui/LogoLoader";
import { useAuth } from "@/components/auth/AuthProvider";
import {
  assignInquiry,
  fetchDashboardSummary,
  fetchInquiries,
  fetchInquiryMembers,
  hasPermission,
  isStaffRole,
  type AuthError,
  type DashboardSummary,
  type InquiryMember,
  type InquiryRecord,
} from "@/lib/auth";
import {
  fetchNewsletterSubscribers,
  type NewsletterSubscriber,
} from "@/lib/content";
import { cn } from "@/lib/utils";

type QueueView = "intake" | "newsletter";

const INTAKE_HASH = "incoming-inquiries";
const NEWSLETTER_HASH = "newsletter-signups";

function viewFromHash(hash: string): QueueView {
  return hash === `#${NEWSLETTER_HASH}` ? "newsletter" : "intake";
}

function QueueViewToggle({
  value,
  onChange,
}: {
  value: QueueView;
  onChange: (next: QueueView) => void;
}) {
  return (
    <div
      role="tablist"
      aria-label="Overview queue"
      className="inline-flex rounded-full border border-border-subtle bg-warm-cream p-0.5"
    >
      {(
        [
          { id: "intake", label: "Intake" },
          { id: "newsletter", label: "Newsletter" },
        ] as const
      ).map((option) => {
        const selected = value === option.id;
        return (
          <button
            key={option.id}
            type="button"
            role="tab"
            aria-selected={selected}
            className={cn(
              "rounded-full px-3 py-1.5 font-heading text-xs font-semibold tracking-wide transition-colors",
              selected
                ? "bg-brand-navy text-white"
                : "text-muted-foreground hover:text-brand-navy",
            )}
            onClick={() => onChange(option.id)}
          >
            {option.label}
          </button>
        );
      })}
    </div>
  );
}

export default function DashboardPage() {
  const router = useRouter();
  const { user, token, isReady } = useAuth();
  const [summary, setSummary] = useState<DashboardSummary | null>(null);
  const [inquiries, setInquiries] = useState<InquiryRecord[] | null>(null);
  const [members, setMembers] = useState<InquiryMember[]>([]);
  const [subscribers, setSubscribers] = useState<NewsletterSubscriber[] | null>(
    null,
  );
  const [queueView, setQueueView] = useState<QueueView>("intake");
  const [loadError, setLoadError] = useState<string | null>(null);
  const [assigningId, setAssigningId] = useState<number | null>(null);
  const [assignError, setAssignError] = useState<string | null>(null);

  const canNewsletter = Boolean(user && hasPermission(user, "canViewNewsletter"));

  useEffect(() => {
    if (!isReady) return;
    if (!user || !token || !isStaffRole(user.role)) {
      router.replace("/login");
    }
  }, [isReady, user, token, router]);

  useEffect(() => {
    if (!token || !user) return;

    const staff = isStaffRole(user.role);
    const newsletter = staff && hasPermission(user, "canViewNewsletter");
    const request = staff
      ? Promise.all([
          fetchDashboardSummary(token),
          fetchInquiries(token),
          fetchInquiryMembers(token),
          newsletter
            ? fetchNewsletterSubscribers(token)
            : Promise.resolve([] as NewsletterSubscriber[]),
        ]).then(([nextSummary, nextInquiries, nextMembers, nextSubscribers]) => {
          setSummary(nextSummary);
          setInquiries(nextInquiries);
          setMembers(nextMembers);
          setSubscribers(newsletter ? nextSubscribers : null);
        })
      : Promise.all([fetchDashboardSummary(token), fetchInquiries(token)]).then(
          ([nextSummary, nextInquiries]) => {
            setSummary(nextSummary);
            setInquiries(nextInquiries);
          },
        );

    request.catch((error: AuthError) => {
      setLoadError(error.error ?? "Unable to load workspace data.");
      setInquiries((current) => current ?? []);
      if (newsletter) {
        setSubscribers((current) => current ?? []);
      }
    });
  }, [token, user]);

  useEffect(() => {
    const syncView = () => {
      const next = viewFromHash(window.location.hash);
      setQueueView(canNewsletter ? next : "intake");
    };
    syncView();
    window.addEventListener("hashchange", syncView);
    return () => window.removeEventListener("hashchange", syncView);
  }, [canNewsletter]);

  useEffect(() => {
    if (inquiries === null) return;
    const hash = window.location.hash;
    if (hash !== `#${INTAKE_HASH}` && hash !== `#${NEWSLETTER_HASH}`) return;
    document
      .getElementById(INTAKE_HASH)
      ?.scrollIntoView({ behavior: "smooth" });
  }, [inquiries, queueView]);

  const inquiryRows = useMemo(
    () =>
      [...(inquiries ?? [])].sort(
        (a, b) =>
          new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
      ),
    [inquiries],
  );

  const newsletterRows = useMemo(
    () =>
      [...(subscribers ?? [])].sort(
        (a, b) =>
          new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
      ),
    [subscribers],
  );

  function selectQueueView(next: QueueView) {
    setQueueView(next);
    const hash = next === "newsletter" ? NEWSLETTER_HASH : INTAKE_HASH;
    window.history.replaceState(null, "", `/dashboard#${hash}`);
    window.dispatchEvent(new Event("hashchange"));
  }

  async function handleAssignInquiry(
    inquiryId: number,
    assignedToId: number | null,
  ) {
    if (!token) return;
    setAssignError(null);
    setAssigningId(inquiryId);
    try {
      const updated = await assignInquiry(token, inquiryId, assignedToId);
      setInquiries((current) =>
        (current ?? []).map((item) => (item.id === updated.id ? updated : item)),
      );
    } catch (error) {
      const apiError = error as AuthError;
      setAssignError(apiError.error ?? "Unable to assign this inquiry.");
    } finally {
      setAssigningId(null);
    }
  }

  if (!isReady || !user) {
    return <PageLoader label="Loading workspace…" />;
  }

  const staff = isStaffRole(user.role);
  const showingNewsletter = staff && canNewsletter && queueView === "newsletter";

  const primaryAction = staff
    ? undefined
    : {
        href: "/get-started",
        label: "Request services",
      };

  return (
    <DashboardShell
      title={staff ? "Overview" : "Your workspace"}
      description={
        staff
          ? "Incoming intake and workspace activity."
          : "Your LEAF-C requests and account details."
      }
      toolbar={<OverviewIdentity user={user} primaryAction={primaryAction} />}
    >
      <div className="space-y-6">
        {summary ? (
          <OverviewKpiGrid
            className={
              staff
                ? canNewsletter
                  ? "xl:grid-cols-4"
                  : "xl:grid-cols-3"
                : "xl:max-w-3xl xl:grid-cols-2"
            }
          >
            {staff ? (
              <>
                <KpiMetric
                  featured
                  accent="gold"
                  label="New inquiries"
                  value={summary.newInquiries ?? 0}
                  hint="Awaiting first review"
                  href={`#${INTAKE_HASH}`}
                  onClick={() => selectQueueView("intake")}
                />
                <KpiMetric
                  accent="charcoal"
                  label="LEAF-C members"
                  value={summary.members ?? 0}
                  hint="Registered staff"
                />
                <KpiMetric
                  accent="navy"
                  label="Training sessions"
                  value={summary.trainingSessions ?? 0}
                  hint="On the calendar"
                  href="/dashboard/training"
                />
                {canNewsletter ? (
                  <KpiMetric
                    accent="orange"
                    label="Newsletter"
                    value={summary.newsletterSubscribers ?? 0}
                    hint="Confirmed sign-ups"
                    href={`#${NEWSLETTER_HASH}`}
                    onClick={() => selectQueueView("newsletter")}
                  />
                ) : null}
              </>
            ) : (
              <>
                <KpiMetric
                  featured
                  accent="orange"
                  label="Your inquiries"
                  value={summary.inquiries}
                  hint="Submitted with this account"
                  href={`#${INTAKE_HASH}`}
                  onClick={() => selectQueueView("intake")}
                />
                <KpiCallout
                  label="Next step"
                  href="/get-started"
                  hrefLabel="Request services"
                >
                  Submit a service inquiry to start an engagement.
                </KpiCallout>
              </>
            )}
          </OverviewKpiGrid>
        ) : null}

        {loadError ? (
          <p className="text-sm text-error" role="alert">
            {loadError}
          </p>
        ) : null}

        {showingNewsletter ? (
          <WorkQueue
            id={INTAKE_HASH}
            eyebrow="Audience"
            title="Newsletter sign-ups"
            description="Confirmed subscribers can receive email. Pending addresses still need to confirm."
            viewAllHref="/dashboard/newsletter"
            headerAction={
              <QueueViewToggle value={queueView} onChange={selectQueueView} />
            }
            loading={subscribers === null}
            loadingLabel="Loading sign-ups…"
            empty={
              subscribers !== null && newsletterRows.length === 0
                ? {
                    message: "No newsletter sign-ups yet.",
                    actionHref: "/dashboard/newsletter",
                    actionLabel: "Open the newsletter desk",
                  }
                : null
            }
            columns={["Email", "Status", "Signed up", "Confirmed"]}
            columnClassName="grid-cols-[minmax(0,1.6fr)_8.5rem_7.5rem_7.5rem]"
          >
            {newsletterRows.map((item) => (
              <NewsletterQueueRow
                key={item.id}
                email={item.email}
                status={
                  <Badge variant={newsletterStatusBadgeVariant(item.status)}>
                    {newsletterStatusLabel(item.status)}
                  </Badge>
                }
                signedUp={formatCompactDate(item.createdAt)}
                confirmed={
                  item.confirmedAt ? formatCompactDate(item.confirmedAt) : "Not yet"
                }
              />
            ))}
          </WorkQueue>
        ) : (
          <WorkQueue
            id={INTAKE_HASH}
            eyebrow={staff ? "Intake" : "Requests"}
            title={staff ? "Incoming inquiries" : "Your inquiries"}
            description={
              staff
                ? "Live submissions from the public intake form. Open a row for the full request and notes."
                : "Requests submitted with this account email. Open a row for the full request and notes."
            }
            headerAction={
              staff && canNewsletter ? (
                <QueueViewToggle value={queueView} onChange={selectQueueView} />
              ) : null
            }
            loading={inquiries === null}
            loadingLabel="Loading inquiries…"
            empty={
              inquiries !== null && inquiryRows.length === 0
                ? {
                    message: staff
                      ? "No incoming inquiries."
                      : "No inquiries yet.",
                    actionHref: staff ? undefined : "/get-started",
                    actionLabel: staff ? undefined : "Request services",
                  }
                : null
            }
            columns={
              staff
                ? ["Reference", "Contact", "Service", "Status", "Submitted"]
                : ["Reference", "Name", "Service", "Status", "Submitted"]
            }
            columnClassName="grid-cols-[7.25rem_minmax(0,1.1fr)_minmax(0,1fr)_auto_6.5rem]"
          >
            {inquiryRows.map((item) => (
              <InquiryQueueRow
                key={item.id}
                reference={item.referenceNumber}
                title={item.fullName}
                email={item.email}
                phone={item.phone}
                organization={item.organization}
                clientType={clientTypeLabel(item.clientType)}
                service={serviceInterestLabel(item.serviceInterest)}
                message={item.message}
                assignedToId={item.assignedToId}
                assignedToName={item.assignedToName}
                status={
                  <Badge variant={inquiryStatusBadgeVariant(item.status)}>
                    {inquiryStatusLabel(item.status)}
                  </Badge>
                }
                statusLabel={inquiryStatusLabel(item.status)}
                date={formatCompactDate(item.createdAt)}
                canAssign={staff}
                members={members}
                assigning={assigningId === item.id}
                assignError={staff ? assignError : null}
                onAssign={
                  staff
                    ? (assignedToId) => {
                        void handleAssignInquiry(item.id, assignedToId);
                      }
                    : undefined
                }
              />
            ))}
          </WorkQueue>
        )}
      </div>
    </DashboardShell>
  );
}
