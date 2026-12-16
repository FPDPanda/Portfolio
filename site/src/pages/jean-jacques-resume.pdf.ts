import { readFile } from "node:fs/promises";

const base = process.env.CONTENT_DIR ?? "../content";

export async function GET() {
  const pdf = await readFile(`${base}/resume/jean-jacques-resume.pdf`);
  return new Response(new Uint8Array(pdf), {
    headers: { "Content-Type": "application/pdf" },
  });
}
