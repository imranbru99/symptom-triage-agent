import { ERRORS, NOTICES } from "@/lib/notices";

export function Flash({ notice, error }: { notice?: string; error?: string }) {
  if (notice && NOTICES[notice]) {
    return (
      <p className="banner banner-ok" role="status">
        {NOTICES[notice]}
      </p>
    );
  }
  if (error && ERRORS[error]) {
    return (
      <p className="banner banner-danger" role="alert">
        {ERRORS[error]}
      </p>
    );
  }
  return null;
}
