// Har section ki heading: chhota label + bari heading + text
// tone: 'light' = safed background, 'gold' = gold background, 'dark' = green background
export default function SectionHead({ eyebrow, title, text, tone = 'light' }) {
  const colors = {
    light: { eyebrow: 'text-gold-dark', title: 'text-brand', text: 'text-muted' },
    gold: { eyebrow: 'text-brand-dark', title: 'text-brand-dark', text: 'text-brand-dark' },
    dark: { eyebrow: 'text-gold-light', title: 'text-white', text: 'text-mint' },
  }[tone];

  return (
    <div className="mb-6 flex max-w-[680px] flex-col gap-2 sm:mb-10 sm:gap-3">
      <span className={`text-[11px] font-semibold tracking-[2px] uppercase sm:text-[13px] ${colors.eyebrow}`}>{eyebrow}</span>
      <h2 className={`text-[22px] leading-tight font-bold sm:text-[30px] md:text-[40px] ${colors.title}`}>{title}</h2>
      {text && <p className={`text-[14px] leading-relaxed sm:text-[17px] ${colors.text}`}>{text}</p>}
    </div>
  );
}      