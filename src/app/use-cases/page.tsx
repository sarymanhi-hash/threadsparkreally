import type { Metadata } from "next";
import { UseCasesClient } from "@/components/use-cases/UseCasesClient";

export const metadata: Metadata = {
  title: "Who it's for",
  description:
    "Threadspark is built for indie series authors and serial or web novelists who need a confirmed record of characters, injuries, items, and secrets.",
  alternates: {
    canonical: "/use-cases",
  },
  openGraph: {
    title: "Who it's for | Threadspark",
    description:
      "Threadspark is built for indie series authors and serial or web novelists who need a confirmed record of characters, injuries, items, and secrets.",
    url: "/use-cases",
  },
};

export default function UseCasesPage() {
  return <UseCasesClient />;
}
