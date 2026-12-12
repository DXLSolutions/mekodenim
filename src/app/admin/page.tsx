import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { Inbox, LogOut, Mail } from "lucide-react";
import { isAdmin, logout, updateStatus } from "@/app/actions/admin";
import { LoginForm } from "@/components/admin/login-form";
import { AdminTabs } from "@/components/admin/admin-tabs";
import { db, isDatabaseConfigured } from "@/lib/db";
import { INQUIRY_TYPES } from "@/lib/validation";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Admin inbox",
  robots: { index: false, follow: false },
};

const STATUSES = ["NEW", "IN_REVIEW", "QUOTED", "CLOSED", "SPAM"] as const;
const STATUS_STYLE: Record<string, string> = {
  NEW: "bg-selvedge text-white",
  IN_REVIEW: "bg-chambray text-ink",
  QUOTED: "bg-indigo text-white",
  CLOSED: "bg-success text-white",
  SPAM: "bg-line text-slate",
};
const fmt = (d: Date) =>
  new Intl.DateTimeFormat("en-GB", {
    dateStyle: "medium",
    timeStyle: "short",
    timeZone: "Asia/Karachi",
  }).format(d);

export default function AdminPage(props: PageProps<"/admin">) {
  return (
    <section className="min-h-screen bg-cotton pb-20 pt-36">
      <div className="shell">
        <Suspense
          fallback={
            <div className="h-96 animate-pulse rounded-4xl bg-white" />
          }
        >
          <AdminContent searchParams={props.searchParams} />
        </Suspense>
      </div>
    </section>
  );
}

async function AdminContent({
  searchParams,
}: {
  searchParams: PageProps<"/admin">["searchParams"];
}) {
  if (!(await isAdmin())) return <LoginForm />;
  if (!isDatabaseConfigured()) {
    return (
      <p className="rounded-3xl bg-white p-8 text-lg">
        DATABASE_URL is not configured. Add your Supabase connection strings to
        the environment.
      </p>
    );
  }

  const sp = await searchParams;
  const tab = sp.tab === "messages" ? "messages" : "inquiries";
  const status = STATUSES.includes(sp.status as (typeof STATUSES)[number])
    ? (sp.status as (typeof STATUSES)[number])
    : undefined;
  const where = status ? { status } : { status: { not: "SPAM" as const } };

  const [inquiries, messages, newInq, newMsg] = await Promise.all([
    tab === "inquiries"
      ? db().inquiry.findMany({
          where,
          orderBy: { createdAt: "desc" },
          take: 100,
        })
      : Promise.resolve([]),
    tab === "messages"
      ? db().contactMessage.findMany({
          where,
          orderBy: { createdAt: "desc" },
          take: 100,
        })
      : Promise.resolve([]),
    db().inquiry.count({ where: { status: "NEW" } }),
    db().contactMessage.count({ where: { status: "NEW" } }),
  ]);

  const rows = tab === "inquiries" ? inquiries : messages;

  return (
    <>
      <AdminTabs active="inbox" />
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div>
          <h1 className="title">Inbox</h1>
          <p className="mt-2 text-slate">
            {newInq} new inquiries, {newMsg} new messages
          </p>
        </div>
        <form action={logout}>
          <button className="btn btn-ghost text-ink" type="submit">
            <LogOut className="h-4 w-4" aria-hidden="true" /> Sign out
          </button>
        </form>
      </div>

      <div className="mt-8 flex flex-wrap items-center gap-2">
        <Link
          href="/admin?tab=inquiries"
          className={cn(
            "flex items-center gap-2 rounded-full px-5 py-3 font-medium",
            tab === "inquiries" ? "bg-ink text-white" : "bg-white",
          )}
        >
          <Inbox className="h-4 w-4" aria-hidden="true" /> Inquiries
        </Link>
        <Link
          href="/admin?tab=messages"
          className={cn(
            "flex items-center gap-2 rounded-full px-5 py-3 font-medium",
            tab === "messages" ? "bg-ink text-white" : "bg-white",
          )}
        >
          <Mail className="h-4 w-4" aria-hidden="true" /> Messages
        </Link>
        <span className="mx-2 h-6 w-px bg-line" aria-hidden="true" />
        <Link
          href={`/admin?tab=${tab}`}
          className={cn(
            "rounded-full px-4 py-2 text-sm",
            !status ? "bg-ink text-white" : "bg-white",
          )}
        >
          Open
        </Link>
        {STATUSES.map((s) => (
          <Link
            key={s}
            href={`/admin?tab=${tab}&status=${s}`}
            className={cn(
              "rounded-full px-4 py-2 text-sm",
              status === s ? "bg-ink text-white" : "bg-white",
            )}
          >
            {s.replace("_", " ").toLowerCase()}
          </Link>
        ))}
      </div>

      {rows.length === 0 ? (
        <div className="mt-8 rounded-[28px] bg-white p-12 text-center text-lg text-slate">
          No {tab} here yet.
        </div>
      ) : (
        <ul className="mt-8 space-y-4">
          {tab === "inquiries"
            ? inquiries.map((r) => (
                <li key={r.id}>
                  <details className="group rounded-3xl bg-white p-6 open:shadow-lg">
                    <summary className="flex cursor-pointer list-none flex-wrap items-center gap-x-6 gap-y-2">
                      <span
                        className={cn(
                          "rounded-full px-3 py-1 text-xs font-semibold",
                          STATUS_STYLE[r.status],
                        )}
                      >
                        {r.status.replace("_", " ")}
                      </span>
                      <span className="font-medium">{r.company}</span>
                      <span className="text-slate">
                        {r.name}, {r.country}
                      </span>
                      <span className="text-slate">
                        {INQUIRY_TYPES.find((t) => t.value === r.type)?.label}
                      </span>
                      <span className="ml-auto text-sm text-slate">
                        {r.reference} · {fmt(r.createdAt)}
                      </span>
                    </summary>
                    <div className="mt-6 grid gap-6 border-t border-line pt-6 lg:grid-cols-[1fr_1.4fr]">
                      <dl className="space-y-2 text-[0.95rem]">
                        <Row k="Email">
                          <a
                            className="link-u text-indigo"
                            href={`mailto:${r.email}?subject=${encodeURIComponent(`Re: ${r.reference}`)}`}
                          >
                            {r.email}
                          </a>
                        </Row>
                        <Row k="Phone">{r.phone ?? "—"}</Row>
                        <Row k="Role">{r.role ?? "—"}</Row>
                        <Row k="Website">{r.website ?? "—"}</Row>
                        <Row k="Categories">
                          {r.categories.join(", ") || "—"}
                        </Row>
                        <Row k="Articles">
                          {(r.items as { code?: string; name: string }[])
                            .map((i) => i.code ?? i.name)
                            .join(", ") || "—"}
                        </Row>
                        <Row k="Quantity">{r.quantity ?? "—"}</Row>
                        <Row k="Timeline">{r.timeline ?? "—"}</Row>
                      </dl>
                      <div>
                        <p className="whitespace-pre-line rounded-2xl bg-cotton p-5">
                          {r.message}
                        </p>
                        <StatusForm
                          kind="inquiry"
                          id={r.id}
                          current={r.status}
                        />
                      </div>
                    </div>
                  </details>
                </li>
              ))
            : messages.map((r) => (
                <li key={r.id}>
                  <details className="rounded-3xl bg-white p-6 open:shadow-lg">
                    <summary className="flex cursor-pointer list-none flex-wrap items-center gap-x-6 gap-y-2">
                      <span
                        className={cn(
                          "rounded-full px-3 py-1 text-xs font-semibold",
                          STATUS_STYLE[r.status],
                        )}
                      >
                        {r.status.replace("_", " ")}
                      </span>
                      <span className="font-medium">{r.name}</span>
                      <span className="text-slate">{r.subject}</span>
                      <span className="ml-auto text-sm text-slate">
                        {r.reference} · {fmt(r.createdAt)}
                      </span>
                    </summary>
                    <div className="mt-6 grid gap-6 border-t border-line pt-6 lg:grid-cols-[1fr_1.4fr]">
                      <dl className="space-y-2 text-[0.95rem]">
                        <Row k="Email">
                          <a
                            className="link-u text-indigo"
                            href={`mailto:${r.email}?subject=${encodeURIComponent(`Re: ${r.reference}`)}`}
                          >
                            {r.email}
                          </a>
                        </Row>
                        <Row k="Company">{r.company ?? "—"}</Row>
                        <Row k="Phone">{r.phone ?? "—"}</Row>
                      </dl>
                      <div>
                        <p className="whitespace-pre-line rounded-2xl bg-cotton p-5">
                          {r.message}
                        </p>
                        <StatusForm
                          kind="contact"
                          id={r.id}
                          current={r.status}
                        />
                      </div>
                    </div>
                  </details>
                </li>
              ))}
        </ul>
      )}
    </>
  );
}

function Row({ k, children }: { k: string; children: React.ReactNode }) {
  return (
    <div className="grid grid-cols-[110px_1fr] gap-3">
      <dt className="text-slate">{k}</dt>
      <dd className="wrap-break-word">{children}</dd>
    </div>
  );
}

function StatusForm({
  kind,
  id,
  current,
}: {
  kind: "inquiry" | "contact";
  id: string;
  current: string;
}) {
  return (
    <form
      action={updateStatus}
      className="mt-4 flex flex-wrap items-center gap-2"
    >
      <input type="hidden" name="kind" value={kind} />
      <input type="hidden" name="id" value={id} />
      <span className="text-sm text-slate">Mark as</span>
      {STATUSES.filter((s) => s !== current).map((s) => (
        <button
          key={s}
          name="status"
          value={s}
          className="rounded-full border border-line px-3 py-1.5 text-sm hover:border-ink"
        >
          {s.replace("_", " ").toLowerCase()}
        </button>
      ))}
    </form>
  );
}
