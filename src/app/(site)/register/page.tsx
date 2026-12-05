import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { ActionForm } from "@/components/action-form";
import { Disclaimer } from "@/components/disclaimer";
import { SubmitButton } from "@/components/submit-button";
import { getCurrentUser, homeFor } from "@/lib/auth";
import { registerAction } from "@/server/auth-actions";

export const metadata: Metadata = { title: "Register" };

export default async function RegisterPage() {
  const user = await getCurrentUser();
  if (user) redirect(homeFor(user.role.name));
  return (
    <section className="section">
      <div className="auth-card stack card">
        <p className="kicker">Register</p>
        <h1 style={{ fontSize: "2.4rem" }}>Keep your own notes</h1>
        <Disclaimer compact />
        <ActionForm action={registerAction} className="stack">
          <label>
            <span>Name</span>
            <input name="name" required />
          </label>
          <label>
            <span>Email</span>
            <input name="email" type="email" autoComplete="username" required />
          </label>
          <label>
            <span>Title</span>
            <input name="title" />
          </label>
          <label>
            <span>Phone</span>
            <input name="phone" />
          </label>
          <label>
            <span>Password</span>
            <input name="password" type="password" autoComplete="new-password" required />
          </label>
          <label>
            <span>Confirm password</span>
            <input name="confirm" type="password" autoComplete="new-password" required />
          </label>
          <label className="hp">
            Company website
            <input name="company_website" tabIndex={-1} autoComplete="off" />
          </label>
          <SubmitButton>Create account</SubmitButton>
        </ActionForm>
        <p className="fine">
          Already registered? <Link href="/login">Sign in</Link>.
        </p>
      </div>
    </section>
  );
}
