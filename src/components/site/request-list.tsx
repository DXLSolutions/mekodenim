"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { toast } from "sonner";

export type RequestItem = { slug: string; name: string; code?: string; kind: "product" | "category"; image?: string };

type Ctx = {
  items: RequestItem[];
  count: number;
  has: (slug: string) => boolean;
  toggle: (item: RequestItem) => void;
  remove: (slug: string) => void;
  clear: () => void;
  open: boolean;
  setOpen: (v: boolean) => void;
};

const RequestListContext = createContext<Ctx | null>(null);
const KEY = "mdm-request-list-v1";

export function RequestListProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<RequestItem[]>([]);
  const [open, setOpen] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(KEY);
      // eslint-disable-next-line react-hooks/set-state-in-effect -- hydrate from storage after mount
      if (raw) setItems(JSON.parse(raw));
    } catch {}
    setReady(true);
  }, []);

  useEffect(() => {
    if (ready) localStorage.setItem(KEY, JSON.stringify(items));
  }, [items, ready]);

  const has = useCallback((slug: string) => items.some((i) => i.slug === slug), [items]);

  const toggle = useCallback(
    (item: RequestItem) => {
      if (items.some((i) => i.slug === item.slug)) {
        setItems((prev) => prev.filter((i) => i.slug !== item.slug));
        toast(`Removed ${item.name}`);
      } else {
        setItems((prev) => [...prev, item]);
        toast.success(`Added ${item.name} to your request list`, {
          action: { label: "View list", onClick: () => setOpen(true) },
        });
      }
    },
    [items],
  );

  const value = useMemo<Ctx>(
    () => ({
      items,
      count: items.length,
      has,
      toggle,
      remove: (slug) => setItems((prev) => prev.filter((i) => i.slug !== slug)),
      clear: () => setItems([]),
      open,
      setOpen,
    }),
    [items, has, toggle, open],
  );

  return <RequestListContext.Provider value={value}>{children}</RequestListContext.Provider>;
}

export function useRequestList() {
  const ctx = useContext(RequestListContext);
  if (!ctx) throw new Error("useRequestList must be used inside RequestListProvider");
  return ctx;
}
