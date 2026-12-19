import { skills } from "../data/constants";

const items = [...new Set(skills.flatMap((group) => group.items))];

function MarqueeGroup({ hidden }) {
  return (
    <div className="marquee-group" aria-hidden={hidden || undefined}>
      {items.map((name) => (
        <span key={name} className="marquee-item">
          {name}
        </span>
      ))}
    </div>
  );
}

// Infinite ticker of skills. The second copy is hidden from assistive tech and
// is removed entirely when the visitor prefers reduced motion (see index.css).
export default function Marquee() {
  return (
    <div className="marquee" role="region" aria-label="Technologies and skills">
      <div className="marquee-track">
        <MarqueeGroup />
        <MarqueeGroup hidden />
      </div>
    </div>
  );
}
