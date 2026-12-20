"use server";

import { updateTag } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";
import { checkPassword, endSession, isAdmin, startSession } from "@/lib/admin-auth";
import { FEATURED_TAG, discardDraft, getFeaturedState, publishDraft, saveDraft, type FeaturedSelection } from "@/lib/featured";

export type LoginState = { error?: string };

export async function loginAction(_prev: LoginState, formData: FormData): Promise<LoginState> {
  const password = String(formData.get("password") ?? "");
  if (!checkPassword(password)) return { error: "Incorrect password." };
  await startSession();
  redirect("/admin/featured");
}

export async function logoutAction() {
  await endSession();
  redirect("/admin/login");
}

export type FeaturedState = ReturnType<typeof getFeaturedState>;
export type ActionResult = { ok: true; state: FeaturedState } | { ok: false; error: string };

async function guarded(fn: () => void): Promise<ActionResult> {
  // re-verify the session in every action — never trust the client
  if (!(await isAdmin())) return { ok: false, error: "Your admin session has expired. Please sign in again." };
  try {
    fn();
    return { ok: true, state: getFeaturedState() };
  } catch (e) {
    const message =
      e instanceof z.ZodError ? e.issues.map(i => i.message).join(" ") : e instanceof Error ? e.message : "Something went wrong.";
    return { ok: false, error: message };
  }
}

/** Saves the draft for every collection in one go (validated per collection). */
export async function saveDraftAction(selection: FeaturedSelection): Promise<ActionResult> {
  return guarded(() => {
    for (const [collectionId, slugs] of Object.entries(selection)) saveDraft({ collectionId, slugs });
  });
}

/** Saves the given draft, then publishes it to the live site. */
export async function publishAction(selection: FeaturedSelection): Promise<ActionResult> {
  const result = await guarded(() => {
    for (const [collectionId, slugs] of Object.entries(selection)) saveDraft({ collectionId, slugs });
    publishDraft();
  });
  if (result.ok) updateTag(FEATURED_TAG); // the homepage shows the new selection on the next request
  return result;
}

/** Throws away draft changes and restores the published selection. */
export async function discardAction(): Promise<ActionResult> {
  return guarded(discardDraft);
}
