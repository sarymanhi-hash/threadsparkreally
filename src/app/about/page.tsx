import type { Metadata } from "next";
import { AboutClient } from "@/components/about/AboutClient";

export const metadata: Metadata = {
  title: "About",
  description:
    "Threadspark is a self-funded prototype built by solo founder Dominique Laws in Sacramento, California to help series authors track story continuity.",
  alternates: {
    canonical: "/about",
  },
  openGraph: {
    title: "About | Threadspark",
    description:
      "Threadspark is a self-funded prototype built by solo founder Dominique Laws in Sacramento, California to help series authors track story continuity.",
    url: "/about",
  },
};

export default function AboutPage() {
  return <AboutClient />;
}
