import { ArrowUpRight, Sparkles } from 'lucide-react';
export function PlaceholderPage({ title, description }) {
  return (
    <section className="page-intro">
      <div className="page-eyebrow">
        <Sparkles size={14} /> YOUR WORKSPACE
      </div>
      <div className="page-title-row">
        <div>
          <h1>{title}</h1>
          <p>{description}</p>
        </div>
        <button
          className="page-action"
          onClick={() => window.open('mailto:support@nexus.example', '_blank')}
        >
          Learn more <ArrowUpRight size={15} />
        </button>
      </div>
      <div className="placeholder-panel">
        <div className="placeholder-orbit">
          <div className="orbit-dot orbit-dot-one" />
          <div className="orbit-dot orbit-dot-two" />
          <Sparkles size={23} />
        </div>
        <h2>{title} is ready for your team</h2>
        <p>
          This is your {title.toLowerCase()} workspace. The tools and insights for this section will
          appear here.
        </p>
      </div>
    </section>
  );
}
