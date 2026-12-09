export default function Logo({ className = 'h-8 w-8' }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} fill="none" aria-hidden="true">
      <path
        d="M14 8h16a24 24 0 0 1 0 48H14V8zm10 11v26h6a13 13 0 0 0 0-26h-6z"
        fill="#FFFFFF"
      />
      <path
        d="M38 26 58 6M58 6H44m14 0v14"
        stroke="#F7931E"
        strokeWidth="6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
