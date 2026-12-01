import { profile } from "./profile";

// Last known npm downloads (Nov 2026), used when the registry is unreachable at build time.
const fallback: Record<string, number> = {
  turbosheet: 6982,
  "better-auth-adapter-prisma8": 1496,
  turboword: 740,
  turbomerge: 606,
  "exceljs-stream-utils": 49,
};

/** npm downloads in the last month per package, fetched once at build time. */
export async function getDownloads(): Promise<Record<string, number>> {
  const names = profile.packages.map((p) => p.name);
  try {
    const res = await fetch(
      `https://api.npmjs.org/downloads/point/last-month/${names.join(",")}`,
      { cache: "force-cache" },
    );
    if (!res.ok) return fallback;
    const data: Record<string, { downloads?: number } | null> = await res.json();
    return Object.fromEntries(
      names.map((n) => [n, data[n]?.downloads ?? fallback[n] ?? 0]),
    );
  } catch {
    return fallback;
  }
}

export const formatNumber = (n: number) => new Intl.NumberFormat("en-US").format(n);
