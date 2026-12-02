import { brandConfig } from "@/data/brandConfig";

function escapeXml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&apos;");
}

export function GET() {
  const mark = escapeXml(brandConfig.mark);
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" fill="none">
  <rect width="64" height="64" rx="8" fill="#11100E" />
  <rect x="4" y="4" width="56" height="56" rx="5" stroke="#B18A52" stroke-opacity="0.45" stroke-width="1" />
  <path d="M32 13L45 20.5V36.5C45 44.2 39.2 49.6 32 52C24.8 49.6 19 44.2 19 36.5V20.5L32 13Z" stroke="#B18A52" stroke-width="1.5" />
  <text x="32" y="37" text-anchor="middle" fill="#D8C29B" font-size="14" font-family="Georgia, serif" letter-spacing="1.5">${mark}</text>
</svg>`;

  return new Response(svg, {
    headers: {
      "Content-Type": "image/svg+xml; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
}
