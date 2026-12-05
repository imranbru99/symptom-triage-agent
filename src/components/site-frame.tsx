import Link from "next/link";
import { NavLinks } from "@/components/nav-links";
import { Wordmark } from "@/components/logo";
import { getCurrentUser, homeFor } from "@/lib/auth";
import { site } from "@/lib/site";

const links = [
  { href: "/", label: "Desk", exact: true },
  { href: "/how-it-works", label: "How it sorts" },
  { href: "/phrases", label: "Phrases" },
  { href: "/pricing", label: "Pricing" },
  { href: "/blog", label: "Journal" },
  { href: "/contact", label: "Contact" },
];

export async function SiteFrame({ children }: { children: React.ReactNode }) {
  const user = await getCurrentUser();
  return (
    <>
      <header className="topbar">
        <div className="wrap-wide rail-bar">
          <Wordmark />
          <NavLinks items={links} className="nav" />
          <div className="cluster">
            {user ? (
              <Link className="btn btn-red btn-small" href={homeFor(user.role.name)}>
                Open desk
              </Link>
            ) : (
              <>
                <Link className="btn btn-small" href="/login">
                  Sign in
                </Link>
                <Link className="btn btn-red btn-small" href="/register">
                  Open an account
                </Link>
              </>
            )}
          </div>
        </div>
      </header>
      <main id="main">{children}</main>
      <footer className="site-footer">
        <div className="wrap footer-grid">
          <div className="stack">
            <strong className="display">Urgency Desk</strong>
            <p>A white desk with a clinic-red stamp. It sorts the symptoms you type into emergency, soon, or routine, then stops.</p>
            <p className="fine">Not a diagnosis. No treatment, doses, or procedures.</p>
            <p className="fine">
              {site.author} · <a href={`mailto:${site.email}`}>{site.email}</a>
            </p>
          </div>
          <div>
            <p className="kicker">Read</p>
            <Link href="/features">What it does</Link>
            <Link href="/method">Method</Link>
            <Link href="/bands">Bands</Link>
            <Link href="/faq">Questions</Link>
            <Link href="/stories">Stories</Link>
            <Link href="/disclaimer">Disclaimer</Link>
          </div>
          <div>
            <p className="kicker">Paper</p>
            <Link href="/privacy">Privacy</Link>
            <Link href="/terms">Terms</Link>
            <Link href="/accessibility">Accessibility</Link>
            <Link href="/changelog">Changelog</Link>
            <Link href={site.github}>GitHub</Link>
          </div>
        </div>
      </footer>
    </>
  );
}
