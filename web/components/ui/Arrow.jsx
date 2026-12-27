/** Drawn rather than typed, so it looks the same whichever font the device falls back to. */
export default function Arrow({ className = "" }) {
  return (
    <svg className={`arrow ${className}`} viewBox="0 0 16 16" aria-hidden="true">
      <path d="M2 8h11.5M9 3.5 13.5 8 9 12.5" />
    </svg>
  );
}
