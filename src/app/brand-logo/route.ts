import { loadBrandLogo } from "@/lib/business";

export const dynamic = "force-static";
export const revalidate = 60;

export async function GET() {
  const logo = await loadBrandLogo();
  if (!logo) return new Response(null, { status: 307, headers: { Location: "/images/logo.png" } });
  return new Response(new Uint8Array(logo.png), { headers: { "Content-Type": "image/png" } });
}
