import { getSafeExternalUrl } from '../config/site';

export function SafeExternalLink({
  href,
  className = '',
  children,
  ariaLabel,
  newTab = true,
}) {
  const safeHref = getSafeExternalUrl(href);
  if (!safeHref) return null;

  const isMailto = safeHref.startsWith('mailto:');
  const openInNewTab = newTab && !isMailto;

  return (
    <a
      href={safeHref}
      className={className}
      aria-label={ariaLabel}
      {...(openInNewTab
        ? { target: '_blank', rel: 'noopener noreferrer' }
        : {})}
    >
      {children}
    </a>
  );
}
