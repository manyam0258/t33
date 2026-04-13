interface SectionEyebrowProps {
  number: string;
  label: string;
}

export default function SectionEyebrow({ number, label }: SectionEyebrowProps) {
  return (
    <div className="flex items-center gap-4 mb-6 reveal-text">
      <div className="w-8 h-px bg-accent" />
      <span className="text-[10px] tracking-[0.3em] text-accent uppercase"
            style={{ fontFamily: 'var(--font-mono)' }}>
        {number} — {label}
      </span>
    </div>
  );
}
