import { NextResponse } from "next/server";

/**
 * Availability lookup endpoint.
 * Runs on the Node.js runtime (Next.js route handler). In production this is
 * where you'd query a real provider/coverage API or database. For the demo it
 * returns deterministic plans derived from the ZIP so results feel consistent.
 */
export const runtime = "nodejs";

const catalog = [
  { name: "Starter", speed: "100 Mbps", price: "47.99" },
  { name: "Stream+", speed: "500 Mbps", price: "64.99" },
  { name: "Fiber Gig", speed: "1 Gbps", price: "89.99" },
  { name: "Business Pro", speed: "2 Gbps", price: "129.99" },
];

export async function POST(req: Request) {
  let zip = "";
  try {
    const body = await req.json();
    zip = String(body?.zip ?? "").trim();
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  if (!/^\d{5}$/.test(zip)) {
    return NextResponse.json({ error: "A valid 5-digit ZIP code is required." }, { status: 422 });
  }

  // Deterministic "coverage": 2–4 plans based on the ZIP.
  const seed = zip.split("").reduce((a, c) => a + Number(c), 0);
  const count = 2 + (seed % 3);
  const plans = catalog.slice(0, count);

  return NextResponse.json({ available: true, zip, plans });
}
