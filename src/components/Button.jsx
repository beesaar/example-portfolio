/**
 * Shared button used across CTAs. `variant` controls fill vs outline styling.
 */
export default function Button({
  children,
  href,
  onClick,
  variant = 'primary',
  type = 'button',
  icon: Icon,
  loading = false,
  className = '',
}) {
  const base =
    'relative inline-flex items-center justify-center gap-2 px-7 py-3 rounded-full font-medium text-sm tracking-wide transition-all duration-300 overflow-hidden disabled:opacity-60 disabled:cursor-not-allowed';

  const variants = {
    primary:
      'bg-gradient-to-r from-violet via-violet-royal to-violet-neon text-mist shadow-glow-sm hover:shadow-glow hover:scale-[1.03] active:scale-95 bg-[length:200%_100%] hover:bg-right',
    outline:
      'border border-smoke/30 text-mist hover:border-violet-neon hover:text-violet-neon hover:shadow-glow-sm hover:scale-[1.03] active:scale-95',
  };

  const content = (
    <span
      className={`${base} ${variants[variant]} ${className}`}
      style={variant === 'primary' ? { backgroundSize: '200% 100%' } : undefined}
    >
      {loading ? (
        <span className="h-4 w-4 rounded-full border-2 border-mist/40 border-t-mist animate-spin" />
      ) : (
        <>
          {Icon && <Icon className="text-base" />}
          {children}
        </>
      )}
    </span>
  );

  if (href) {
    return (
      <a href={href} onClick={onClick} target={href.startsWith('http') ? '_blank' : undefined} rel="noreferrer">
        {content}
      </a>
    );
  }

  return (
    <button type={type} onClick={onClick} disabled={loading}>
      {content}
    </button>
  );
}
