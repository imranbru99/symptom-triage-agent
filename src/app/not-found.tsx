import Link from "next/link";
import { SiteFrame } from "@/components/site-frame";

export default function NotFound() {
  return (
    <SiteFrame>
      <section className="section">
        <div className="wrap stack">
          <p className="kicker">404</p>
          <h1>That page is not on the desk</h1>
          <p className="lede">The address does not match a public page, a note, or an admin screen.</p>
          <div className="cluster">
            <Link className="btn btn-red" href="/">
              Back to the start
            </Link>
            <Link className="btn" href="/contact">
              Ask the desk
            </Link>
          </div>
        </div>
      </section>
    </SiteFrame>
  );
}
