import { site } from "@/config/site";
import { loadBrandLogo } from "@/lib/business";
import { drawShareImage } from "@/lib/share-image";

export const dynamic = "force-static";
export const revalidate = 60;

export async function GET() {
  const logo = await loadBrandLogo();
  if (!logo) {
    return new Response(null, { status: 307, headers: { Location: site.shareImage.src } });
  }
  return new Response(new Uint8Array(drawShareImage(logo)), {
    headers: { "Content-Type": "image/png" },
  });
}
