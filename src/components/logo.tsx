import Link from "next/link";

export function Logo() {
  return (
    <span className="logo">
      <span className="logo-mark" aria-hidden="true">UD</span>
      <span>Urgency Desk</span>
    </span>
  );
}

export function Wordmark({ href = "/" }: { href?: string }) {
  return (
    <Link href={href} aria-label="Urgency Desk home">
      <Logo />
    </Link>
  );
}
