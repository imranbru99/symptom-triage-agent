import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { ActionForm } from "@/components/action-form";
import { SubmitButton } from "@/components/submit-button";
import { getCurrentUser, homeFor } from "@/lib/auth";
import { one, safeNextPath } from "@/lib/format";
import { loginAction } from "@/server/auth-actions";

export const metadata: Metadata = { title: "Sign in" };

export default async function LoginPage({ searchParams }: { searchParams: Promise<{ next?: string | string[] }> }) {
  const user = await getCurrentUser();
  if (user) redirect(homeFor(user.role.name));
  const query = await searchParams;
  const next = safeNextPath(one(query.next), "");
  return (
    <section className="section">
      <div className="auth-card stack card">
        <p className="kicker">Sign in</p>
        <h1 style={{ fontSize: "2.4rem" }}>Open the desk</h1>
        <ActionForm action={loginAction} className="stack">
          {next ? <input type="hidden" name="next" value={next} /> : null}
          <label>
            <span>Email</span>
            <input name="email" type="email" autoComplete="username" required />
          </label>
          <label>
            <span>Password</span>
            <input name="password" type="password" autoComplete="current-password" required />
          </label>
          <SubmitButton>Sign in</SubmitButton>
        </ActionForm>
        <p className="fine">
          New here? <Link href="/register">Create an account</Link>. Seeded logins are listed in the README.
        </p>
      </div>
    </section>
  );
}
