import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Demo",
  description:
    "Try the interactive Threadspark demo preloaded with The Glass Meridian (36,420 words) to inspect story-state tracking and continuity flags.",
  alternates: {
    canonical: "/studio",
  },
  openGraph: {
    title: "Demo | Threadspark",
    description:
      "Try the interactive Threadspark demo preloaded with The Glass Meridian (36,420 words) to inspect story-state tracking and continuity flags.",
    url: "/studio",
  },
};

export default function StudioLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
