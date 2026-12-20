import "server-only";
import { writeFileSync } from "node:fs";
import { join } from "node:path";
import { cacheTag } from "next/cache";
import { z } from "zod";
import { COLLECTION_ORDER, COLLECTIONS, PRODUCTS, type CollectionId } from "@/data/site";
import { db, transaction } from "./db";
import snapshot from "@/data/featured-published.json";

import { MAX_FEATURED, curatedProducts, type FeaturedSelection } from "./curation";

/** Admin-curated featured products: up to 10 per collection, in the admin's display order. */
export { MAX_FEATURED, type FeaturedSelection };
export const FEATURED_TAG = "featured-products";
// Every collection is curated (up to 10 each). The Collection Explorer shows all of them; the homepage
// "featured designs" section uses Inky Glossy + Matt Decore (the Wooden Series has its own showcase).
export const COLLECTION_IDS: CollectionId[] = COLLECTION_ORDER;

export type Stage = "draft" | "published";

/**
 * Where the selection comes from. Locally: the SQLite database the admin edits. On Vercel (or with
 * KEDONIX_CURATION_SOURCE=file): the snapshot in src/data/featured-published.json, which publishing in the local
 * admin rewrites. Serverless hosts can't keep a database file, so the live site reads the snapshot that was
 * deployed with the code — to change the live selection, publish locally, then commit and redeploy.
 */
export const CURATION_READ_ONLY = !!process.env.VERCEL || process.env.KEDONIX_CURATION_SOURCE === "file";
const READ_ONLY_MESSAGE =
  "The live site is read-only. Change the selection in the admin on your computer, publish, then commit and redeploy.";
const SNAPSHOT_FILE = "src/data/featured-published.json";

const empty = (): FeaturedSelection => Object.fromEntries(COLLECTION_IDS.map(id => [id, []])) as unknown as FeaturedSelection;

/** Validates a selection for one collection: ≤ 10, no duplicates, every slug is a real product of that collection. */
export const selectionSchema = z
  .object({
    collectionId: z.enum(COLLECTION_IDS as [CollectionId, ...CollectionId[]]),
    slugs: z.array(z.string().min(1)).max(MAX_FEATURED, `Select at most ${MAX_FEATURED} products per collection.`),
  })
  .superRefine(({ collectionId, slugs }, ctx) => {
    if (new Set(slugs).size !== slugs.length) ctx.addIssue({ code: "custom", message: "A product can only be featured once." });
    for (const slug of slugs) {
      const p = PRODUCTS.find(x => x.slug === slug);
      if (!p) ctx.addIssue({ code: "custom", message: `Unknown product: ${slug}` });
      else if (p.collectionId !== collectionId)
        ctx.addIssue({ code: "custom", message: `${p.name} is not in ${COLLECTIONS[collectionId].name}.` });
    }
  });

/** keeps only slugs that still match the catalogue (e.g. a product removed from the data) */
function fromSnapshot(): FeaturedSelection {
  const out = empty();
  const sel = snapshot.selection as Record<string, string[]>;
  for (const id of COLLECTION_IDS) {
    out[id] = (sel[id] ?? []).filter(slug => PRODUCTS.some(p => p.slug === slug && p.collectionId === id)).slice(0, MAX_FEATURED);
  }
  return out;
}

function read(stage: Stage): FeaturedSelection {
  if (CURATION_READ_ONLY) return fromSnapshot();
  const rows = db()
    .prepare("SELECT collection_id, slug FROM featured_products WHERE stage = ? ORDER BY collection_id, position")
    .all(stage) as { collection_id: string; slug: string }[];
  const out = empty();
  for (const r of rows) {
    const id = r.collection_id as CollectionId;
    // ignore anything that no longer matches the catalogue (e.g. a product removed from the data)
    if (out[id] && PRODUCTS.some(p => p.slug === r.slug && p.collectionId === id)) out[id].push(r.slug);
  }
  return out;
}

function updatedAt(stage: Stage): string | null {
  if (CURATION_READ_ONLY) return snapshot.publishedAt ?? null;
  const row = db().prepare("SELECT updated_at FROM featured_meta WHERE stage = ?").get(stage) as { updated_at: string } | undefined;
  return row?.updated_at ?? null;
}

/** Published selection for the public site. Cached; publishing refreshes it via updateTag(FEATURED_TAG). */
export async function getPublishedFeatured(): Promise<FeaturedSelection> {
  "use cache";
  cacheTag(FEATURED_TAG);
  return read("published");
}

/** The Collection Explorer's dataset: only the published curated product records (≤ 10 per collection). */
export async function getCuratedProducts() {
  return curatedProducts(await getPublishedFeatured());
}

/** Admin view: draft + published state (call only after the admin session is verified). */
export function getFeaturedState() {
  const draft = read("draft");
  const published = read("published");
  return {
    draft,
    published,
    draftUpdatedAt: updatedAt("draft"),
    publishedAt: updatedAt("published"),
    unpublished: JSON.stringify(draft) !== JSON.stringify(published),
    readOnly: CURATION_READ_ONLY,
  };
}

const touch = (stage: Stage) =>
  db().prepare("INSERT INTO featured_meta (stage, updated_at) VALUES (?, ?) ON CONFLICT(stage) DO UPDATE SET updated_at = excluded.updated_at").run(stage, new Date().toISOString());

/** Replaces the draft selection of one collection (validated). */
export function saveDraft(input: unknown) {
  if (CURATION_READ_ONLY) throw new Error(READ_ONLY_MESSAGE);
  const { collectionId, slugs } = selectionSchema.parse(input);
  transaction(conn => {
    conn.prepare("DELETE FROM featured_products WHERE stage = 'draft' AND collection_id = ?").run(collectionId);
    const insert = conn.prepare("INSERT INTO featured_products (stage, collection_id, slug, position) VALUES ('draft', ?, ?, ?)");
    slugs.forEach((slug, i) => insert.run(collectionId, slug, i));
    touch("draft");
  });
}

/** Copies one stage over the other: publish (draft → published) or discard (published → draft). */
function copy(from: Stage, to: Stage) {
  if (CURATION_READ_ONLY) throw new Error(READ_ONLY_MESSAGE);
  transaction(conn => {
    conn.prepare("DELETE FROM featured_products WHERE stage = ?").run(to);
    conn.prepare("INSERT INTO featured_products (stage, collection_id, slug, position) SELECT ?, collection_id, slug, position FROM featured_products WHERE stage = ?").run(to, from);
    touch(to);
  });
}
/** Publishes locally and rewrites the snapshot the deployed site reads (commit it and redeploy to go live). */
export const publishDraft = () => {
  copy("draft", "published");
  writeFileSync(
    join(process.cwd(), SNAPSHOT_FILE),
    JSON.stringify({ publishedAt: updatedAt("published"), selection: read("published") }, null, 2) + "\n",
  );
};

export const discardDraft = () => copy("published", "draft");
