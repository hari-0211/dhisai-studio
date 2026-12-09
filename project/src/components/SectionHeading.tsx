export default function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = 'center',
}: {
  eyebrow: string;
  title: string;
  subtitle?: string;
  align?: 'center' | 'left';
}) {
  return (
    <div className={align === 'center' ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl'}>
      <span className="eyebrow">
        <span className="h-1.5 w-1.5 rounded-full bg-amber" />
        {eyebrow}
      </span>
      <h2 className="section-heading mt-5">{title}</h2>
      {subtitle && (
        <p className="mt-4 text-base leading-relaxed text-slateGrey sm:text-lg">
          {subtitle}
        </p>
      )}
    </div>
  );
}
