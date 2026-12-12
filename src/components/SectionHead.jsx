import Reveal from './Reveal.jsx';

// Consistent section header: numbered eyebrow row + big title with an italic
// accent word. The index is purely editorial (01, 02, …).
export default function SectionHead({ index, eyebrow, title, accent }) {
  return (
    <Reveal as="div" className="section__head">
      <div className="section__meta">
        {index && (
          <span className="section__num" aria-hidden="true">
            {index}
          </span>
        )}
        <span className="label">{eyebrow}</span>
        <span className="section__rule" aria-hidden="true" />
      </div>
      <h2 className="section-title">
        {title} <span className="accent">{accent}</span>
      </h2>
    </Reveal>
  );
}
