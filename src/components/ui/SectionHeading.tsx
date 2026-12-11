type Props = {
  label: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
  light?: boolean;
};

export function SectionHeading({ label, title, description, align = 'left' }: Props) {
  const alignClass = align === 'center' ? 'items-center text-center' : 'items-start text-left';
  return (
    <div className={`flex flex-col ${alignClass} gap-5 mb-14 md:mb-20`}>
      <span className="section-label">{label}</span>
      <h2 className="font-display text-[clamp(2rem,5vw,3.8rem)] leading-[0.95] tracking-[-0.03em] font-semibold text-[var(--fg)] max-w-[900px]">
        {title}
      </h2>
      {description && (
        <p className="text-[var(--muted)] text-base md:text-lg leading-relaxed max-w-[640px] font-body">
          {description}
        </p>
      )}
    </div>
  );
}
