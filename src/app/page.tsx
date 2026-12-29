import type { Metadata } from "next";
import { HomeClient } from "@/components/home/HomeClient";

export const metadata: Metadata = {
  title: {
    absolute: "Threadspark | Continuity tracking for series authors",
  },
  description:
    "Threadspark builds a story bible from your manuscripts and flags continuity errors: healed injuries, vanished items, secrets a character shouldn't know yet. Early prototype for series authors.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Threadspark | Continuity tracking for series authors",
    description:
      "Threadspark builds a story bible from your manuscripts and flags continuity errors: healed injuries, vanished items, secrets a character shouldn't know yet. Early prototype for series authors.",
    url: "/",
  },
};

export default function HomePage() {
  return <HomeClient />;
}
