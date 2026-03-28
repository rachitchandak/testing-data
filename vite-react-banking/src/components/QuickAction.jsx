import './QuickAction.css';

export default function QuickAction({ icon, label, color }) {
  return (
    <button className="quick-action" style={{ '--qa-color': color }}>
      <span className="quick-action__icon">{icon}</span>
      <span className="quick-action__label">{label}</span>
    </button>
  );
}
