export default function Logo() {
  return (
    <div className="flex items-center gap-2.5 group cursor-pointer">
      <svg width="36" height="36" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg" className="flex-shrink-0">
        <defs>
          <linearGradient id="logoGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#7C3AED" />
            <stop offset="50%" stopColor="#9F67FF" />
            <stop offset="100%" stopColor="#06B6D4" />
          </linearGradient>
        </defs>
        <path
          d="M8 6 L8 30 L28 30"
          stroke="url(#logoGrad)"
          strokeWidth="3.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
        <path
          d="M8 18 L20 18"
          stroke="url(#logoGrad)"
          strokeWidth="2.5"
          strokeLinecap="round"
          opacity="0.6"
        />
        <circle cx="28" cy="30" r="3" fill="url(#logoGrad)" />
      </svg>
      <span className="font-serif font-700 text-xl tracking-wide text-slate-900 dark:text-white group-hover:text-gradient transition-all duration-300" style={{ fontWeight: 700 }}>
        Lumina
      </span>
    </div>
  );
}
