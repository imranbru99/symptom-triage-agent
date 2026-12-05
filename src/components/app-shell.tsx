import { NavLinks } from "@/components/nav-links";
import { Wordmark } from "@/components/logo";
import { getCurrentUser } from "@/lib/auth";

export async function AppShell({
  title,
  items,
  children,
}: {
  title: string;
  items: { href: string; label: string; exact?: boolean }[];
  children: React.ReactNode;
}) {
  const user = await getCurrentUser();
  return (
    <div className="app-shell">
      <aside className="side">
        <Wordmark />
        <p className="kicker">{title}</p>
        <NavLinks items={items} className="side-nav" label={title} />
        <div className="side-user">
          <strong>{user?.name}</strong>
          <span className="fine">{user?.role.name}</span>
          <a href="/api/auth/logout">Sign out</a>
        </div>
      </aside>
      <div className="app-main">
        <main id="main">{children}</main>
      </div>
    </div>
  );
}
