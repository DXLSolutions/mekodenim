import type { Metadata } from "next";
import { DroppedStitch } from "@/components/site/dropped-stitch";

export const metadata: Metadata = { title: "Page not found", robots: { index: false } };

export default function NotFound() {
  return <DroppedStitch />;
}
