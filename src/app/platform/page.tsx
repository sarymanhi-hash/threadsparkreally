import type { Metadata } from "next";
import { PlatformClient } from "@/components/platform/PlatformClient";

export const metadata: Metadata = {
  title: "How it works",
  description:
    "Language models read your manuscripts and propose a story bible you confirm; fixed rules then check chapters against that record.",
  alternates: {
    canonical: "/platform",
  },
  openGraph: {
    title: "How it works | Threadspark",
    description:
      "Language models read your manuscripts and propose a story bible you confirm; fixed rules then check chapters against that record.",
    url: "/platform",
  },
};

export default function PlatformPage() {
  return <PlatformClient />;
}
