export function BotanicalSprig({
  className = "w-28 h-28 text-botanical-green/35",
}: {
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 120 120"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M16 106C36 82 58 58 96 18"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <path
        d="M42 78C30 74 22 62 24 48C38 50 48 62 42 78Z"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      <path
        d="M54 64C68 62 80 68 86 80C72 82 58 76 54 64Z"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      <path
        d="M66 48C56 42 52 28 56 16C68 20 74 34 66 48Z"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      <path
        d="M78 36C90 34 102 38 108 48C94 52 82 46 78 36Z"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      <path
        d="M96 18C98 10 104 6 112 6C110 14 104 18 96 18Z"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function CrestDivider({ dark = false }: { dark?: boolean }) {
  const line = dark ? "bg-soft-lavender/30" : "bg-border-soft";
  const stroke = dark ? "#E8D5A3" : "#B98E34";
  return (
    <div className="flex items-center justify-center gap-3" aria-hidden="true">
      <span className={`h-px w-12 ${line}`} />
      <svg width="16" height="18" viewBox="0 0 16 18" fill="none">
        <path
          d="M8 1L14.5 4.75V13.25L8 17L1.5 13.25V4.75L8 1Z"
          stroke={stroke}
          strokeWidth="1.2"
        />
        <circle cx="8" cy="9" r="2" fill={stroke} />
      </svg>
      <span className={`h-px w-12 ${line}`} />
    </div>
  );
}
