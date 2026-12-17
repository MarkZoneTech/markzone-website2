/**
 * The topics that are written, per language. The MarkZone Manager app reads this to decide whether its ⓘ panel
 * opens a page's own topic or the manual home (a section whose topic is not written yet).
 */
import { getCollection } from 'astro:content';

export async function GET() {
  const ids = async (c: 'guide' | 'guideAr') => (await getCollection(c)).filter((e) => !e.data.draft).map((e) => e.id).sort();
  return new Response(JSON.stringify({ en: await ids('guide'), ar: await ids('guideAr') }), {
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
  });
}
