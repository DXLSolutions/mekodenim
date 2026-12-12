import Link from "next/link";
import { Inbox, LayoutGrid } from "lucide-react";
import { cn } from "@/lib/utils";

export function AdminTabs({ active }: { active: "inbox" | "catalog" }) {
  return (
    <nav className="mb-10 inline-flex rounded-full bg-white p-1.5" aria-label="Admin sections">
      {[
        { key: "inbox", href: "/admin", label: "Inbox", icon: Inbox },
        { key: "catalog", href: "/admin/catalog", label: "Catalog", icon: LayoutGrid },
      ].map((t) => (
        <Link
          key={t.key}
          href={t.href}
          aria-current={active === t.key ? "page" : undefined}
          className={cn("flex items-center gap-2 rounded-full px-5 py-2.5 font-medium transition-colors", active === t.key ? "bg-ink text-white" : "text-ink hover:bg-mist")}
        >
          <t.icon className="h-4 w-4" aria-hidden="true" /> {t.label}
        </Link>
      ))}
    </nav>
  );
}
