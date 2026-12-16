import sharp from "sharp";
import { getSite } from "../lib/content";

const escape = (text: string) =>
  text.replaceAll("&", "&amp;").replaceAll("<", "&lt;");

export async function GET() {
  const { name, headline } = (await getSite()).data;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630">
    <rect width="1200" height="630" fill="#0d1117"/>
    <rect x="80" y="180" width="96" height="8" fill="#5eead4"/>
    <g font-family="Segoe UI, DejaVu Sans, sans-serif">
      <text x="80" y="300" font-size="84" font-weight="700" fill="#e6edf3">${escape(name)}</text>
      <text x="80" y="380" font-size="38" fill="#a3adba">${escape(headline)}</text>
    </g>
  </svg>`;
  const png = await sharp(Buffer.from(svg)).png().toBuffer();
  return new Response(new Uint8Array(png), {
    headers: { "Content-Type": "image/png" },
  });
}
