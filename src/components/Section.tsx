import { Reveal } from "./Motion";

export function SectionTitle({
  number,
  label,
  title,
  id,
}: {
  number: string;
  label: string;
  title: string;
  id: string;
}) {
  return (
    <Reveal className="section-title">
      <span className="kicker">
        <b>{number}</b>
        {label}
      </span>
      <h2 id={id}>
        {title}
        <span>.</span>
      </h2>
    </Reveal>
  );
}

export function Tags({ items }: { items: string[] }) {
  return (
    <ul className="tags">
      {items.map((s) => (
        <li key={s}>{s}</li>
      ))}
    </ul>
  );
}
