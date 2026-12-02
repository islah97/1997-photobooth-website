import { loadBrandLogo } from "@/lib/business";
import { squareLogo } from "@/lib/brand-logo";

export const dynamic = "force-static";
export const revalidate = 60;

/** The browser-tab icon, made from the logo uploaded in the admin. */
export async function GET() {
  const logo = await loadBrandLogo();
  if (!logo) return new Response(null, { status: 307, headers: { Location: "/images/icon.png" } });
  return new Response(new Uint8Array(squareLogo(logo)), { headers: { "Content-Type": "image/png" } });
}
