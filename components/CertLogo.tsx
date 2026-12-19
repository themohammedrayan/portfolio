/** Issuer marks for the certificates list, drawn inline (decorative: the issuer is in the text). */
export function certBrand(name: string, issuer?: string): "google" | "microsoft" | "hackerrank" | null {
  const s = `${name} ${issuer ?? ""}`.toLowerCase();
  if (s.includes("google")) return "google";
  if (s.includes("microsoft") || s.includes("azure")) return "microsoft";
  if (s.includes("hackerrank")) return "hackerrank";
  return null;
}

export default function CertLogo({ brand }: { brand: NonNullable<ReturnType<typeof certBrand>> }) {
  if (brand === "microsoft")
    return (
      <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
        <rect x="2" y="2" width="9.5" height="9.5" fill="#F25022" />
        <rect x="12.5" y="2" width="9.5" height="9.5" fill="#7FBA00" />
        <rect x="2" y="12.5" width="9.5" height="9.5" fill="#00A4EF" />
        <rect x="12.5" y="12.5" width="9.5" height="9.5" fill="#FFB900" />
      </svg>
    );
  if (brand === "hackerrank")
    return (
      <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
        <path d="M12 1.5 21.1 6.75v10.5L12 22.5 2.9 17.25V6.75z" fill="#2EC866" />
        <path d="M9 7.5v9M15 7.5v9M9 12h6" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" fill="none" />
      </svg>
    );
  // Google "G": four coloured arcs and the bar
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
      <path d="M21.6 12.23c0-.68-.06-1.36-.18-2.02H12v3.83h5.39a4.6 4.6 0 0 1-2 3.02v2.5h3.23c1.9-1.75 2.98-4.32 2.98-7.33z" fill="#4285F4" />
      <path d="M12 22c2.7 0 4.96-.9 6.62-2.43l-3.23-2.5c-.9.6-2.04.95-3.39.95-2.6 0-4.8-1.76-5.6-4.12H3.07v2.58A10 10 0 0 0 12 22z" fill="#34A853" />
      <path d="M6.4 13.9a6 6 0 0 1 0-3.8V7.52H3.07a10 10 0 0 0 0 8.96z" fill="#FBBC05" />
      <path d="M12 5.98c1.47 0 2.79.5 3.83 1.5l2.86-2.86A9.6 9.6 0 0 0 12 2a10 10 0 0 0-8.93 5.52L6.4 10.1C7.2 7.74 9.4 5.98 12 5.98z" fill="#EA4335" />
    </svg>
  );
}
