export type PerkProps = {
  text: string;
  description: string;
};

export default function Perk({ text, description }: PerkProps) {
  return (
    <li
      className={
        'perk [counter-increment:perk] pt-4.5 pr-0 pb-4.5 pl-13.5 relative before:content-["0"_counter(perk)] before:[font:500_var(--fs-xs)/1_var(--font-mono)] before:text-[color:var(--c-clay)] before:absolute before:top-5 before:left-0 after:content-[""] after:[background:var(--c-line-2)] after:[transform-origin:0] after:h-[1px] after:[transform:scaleX(var(--draw,1))] after:absolute after:top-0 after:left-0 after:right-0'
      }
    >
      <b className="[font:400_1.15rem/1.1_var(--font-display)] uppercase tracking-[.03em] mb-1.5 block">{text}</b>
      <p className="text-[length:var(--fs-sm)] text-[color:var(--c-muted)] max-w-[44ch]">{description}</p>
    </li>
  );
}
