import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Forbidden" };

export default function ForbiddenPage() {
  return (
    <section className="section">
      <div className="wrap stack">
        <p className="kicker">403</p>
        <h1>That door stays shut</h1>
        <p className="lede">Staff cannot edit roles or delete users. If you are signed in as staff, an administrator has to do that work.</p>
        <div className="cluster">
          <Link className="btn btn-red" href="/admin">
            Back to the desk
          </Link>
          <Link className="btn" href="/">
            Public page
          </Link>
        </div>
      </div>
    </section>
  );
}
