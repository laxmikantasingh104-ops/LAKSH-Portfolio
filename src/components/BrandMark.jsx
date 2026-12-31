export function BrandMark({ compact = false }) {
  return (
    <span className="brand-mark">
      <svg
        className="brand-monogram"
        width="32"
        height="32"
        viewBox="0 0 64 64"
        aria-hidden="true"
        focusable="false"
      >
        <rect width="64" height="64" rx="12" fill="currentColor" />
        <path d="M17 18h6v23h13v6H17V18Z" className="brand-monogram-l" />
        <path
          d="M40 24c-2.2 0-3.6 1-3.6 2.6 0 1.8 1.5 2.4 4.3 3.2 4.1 1.2 7.3 2.8 7.3 7.4 0 5.3-4.1 8.8-10.3 8.8-3.4 0-6.2-.9-8.3-2.3l2.4-4.7c1.6 1.1 3.7 1.9 5.9 1.9 2.7 0 4.3-1.1 4.3-2.9 0-1.9-1.4-2.6-4.5-3.5-4-1.2-7.1-2.8-7.1-7.2 0-4.9 3.9-8.4 9.7-8.4 2.8 0 5.2.6 7 1.7l-2.1 4.6c-1.5-.8-3.2-1.2-5-1.2Z"
          className="brand-monogram-s"
        />
      </svg>
      {!compact && (
        <span className="brand-wordmark">LAKSH</span>
      )}
    </span>
  );
}
