// Al Hijaz logo: star + green dabba + chaand + naam
export default function Logo() {
  return (
    <div className="flex items-center gap-3">
      <svg width="40" height="54" viewBox="0 0 40 54" aria-hidden="true">
        <path d="M20 0l2.6 5.3 5.8.8-4.2 4.1 1 5.8L20 13.3 14.8 16l1-5.8-4.2-4.1 5.8-.8z" fill="#C9A227" />
        <rect x="4" y="20" width="32" height="34" fill="#219144" />
        <circle cx="18" cy="37" r="10" fill="#FFFFFF" />
        <circle cx="22.5" cy="33.5" r="9" fill="#219144" />
      </svg>
      <div className="flex flex-col leading-none">
        <span className="text-2xl font-semibold tracking-wide text-logo">AL HIJAZ</span>
        <span className="mt-1 text-xs font-semibold tracking-[4px] text-gold-dark">PACKAGES</span>
      </div>
    </div>
  );
}