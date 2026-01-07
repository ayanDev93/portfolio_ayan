export const dynamic = "force-dynamic";
export const revalidate = 0;

import dynamicImport from "next/dynamic";

const GamesPageClient = dynamicImport(
  () => import("../components/games/GamesPageClient"),
  {
    ssr: false,
  }
);

export default function GamesPage() {
  return <GamesPageClient />;
}
