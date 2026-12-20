import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { Suspense } from "react";
import { adminConfigured, isAdmin } from "@/lib/admin-auth";
import LoginForm from "./LoginForm";

export const metadata: Metadata = { title: "Sign in" };

export default function LoginPage() {
  return (
    <div className="wrap grid place-items-center py-20">
      <div className="w-full max-w-sm rounded-[6px] border border-line bg-surface p-7 shadow-[0_30px_60px_-40px_rgb(30_46_40/0.6)]">
        <p className="t-overline text-xs tracking-[0.16em] text-mineral uppercase">KEDONIX admin</p>
        <h1 className="t-h2 mt-1 text-ink">Sign in</h1>
        <Suspense fallback={<div className="mt-6 h-32 animate-pulse rounded-[3px] bg-well" />}>
          <LoginBody />
        </Suspense>
      </div>
    </div>
  );
}

async function LoginBody() {
  if (await isAdmin()) redirect("/admin/featured");
  if (!adminConfigured())
    return (
      <p className="mt-5 rounded-[3px] border border-gold/50 bg-gold-soft p-4 text-sm text-ink">
        Admin access is not configured. Set <code className="font-semibold">ADMIN_PASSWORD</code> in <code>.env.local</code> and restart the
        server.
      </p>
    );
  return <LoginForm />;
}
