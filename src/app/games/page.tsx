"use client";

import dynamic from "next/dynamic";

const GamesPageClient = dynamic(
  () => import("../components/games/GamesPageClient"),
  {
    ssr: false,
  }
);

export default function GamesPage() {
  return <GamesPageClient />;
}
