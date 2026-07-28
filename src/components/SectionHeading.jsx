/**
 * Consistent eyebrow + heading + optional subtext used to open every section.
 */
export default function SectionHeading({ eyebrow, title, subtitle, align = 'center' }) {
  const alignment = align === 'left' ? 'items-start text-left' : 'items-center text-center';

  return (
    <div className={`flex flex-col ${alignment} mb-14`}>      
      <div className="flex items-center gap-4 mb-4">
        <div className="h-0.5 w-12 bg-violet-neon/60 rounded-sm" />
        {eyebrow && (
          <span className="text-xs uppercase tracking-[0.28em] text-violet-neon/80 font-medium">
            {eyebrow}
          </span>
        )}
      </div>

      <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-extrabold text-mist text-gradient break-words whitespace-normal">
        {title}
      </h2>

      {subtitle && (
        <p className="mt-4 max-w-2xl w-full break-words whitespace-normal text-smoke text-base leading-relaxed">{subtitle}</p>
      )}
    </div>
  );
}