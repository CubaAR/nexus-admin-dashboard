import { Hexagon, ShieldCheck } from 'lucide-react';

export function AuthBrandPanel() {
  return (
    <section className="auth-brand-panel" aria-label="About Nexus Admin">
      <div className="auth-brand-lockup">
        <span className="auth-brand-mark">
          <Hexagon size={23} strokeWidth={2.5} />
        </span>
        <span>
          Nexus<span> Admin</span>
        </span>
      </div>
      <div className="auth-brand-copy">
        <span className="auth-eyebrow">
          <ShieldCheck size={15} /> Commerce workspace
        </span>
        <h1>Clarity for every part of your business.</h1>
        <p>
          Orders, customers, inventory, and performance come together in one thoughtful workspace.
        </p>
      </div>
      <div className="auth-brand-foot">A focused workspace for better decisions.</div>
    </section>
  );
}
