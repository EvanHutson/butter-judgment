'use client';
/** A small card shown where a Lab Pro feature would be. */
export default function ProUpsell({ title, children, onClose }: { title: string; children?: React.ReactNode; onClose?: () => void }) {
  return (
    <div className="upsell" role="note">
      <div className="upsell-top"><span className="probadge">Lab Pro</span><b>{title}</b>{onClose && <button type="button" className="upsell-x" aria-label="Close" onClick={onClose}>×</button>}</div>
      {children && <p>{children}</p>}
      <a className="btn main" href="/pro">Try Lab Pro free for 7 days</a>
    </div>
  );
}
