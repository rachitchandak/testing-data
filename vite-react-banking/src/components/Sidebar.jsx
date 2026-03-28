import './Sidebar.css';

const menuItems = [
  { icon: '📊', label: 'Dashboard', active: true },
  { icon: '💳', label: 'Cards' },
  { icon: '🔄', label: 'Transfers' },
  { icon: '📈', label: 'Investments' },
  { icon: '📄', label: 'Statements' },
  { icon: '⚙️', label: 'Settings' },
];

export default function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="sidebar__logo">
        <span className="sidebar__logo-icon">🏦</span>
        <span className="sidebar__logo-text">NexBank</span>
      </div>
      <nav className="sidebar__nav">
        {menuItems.map(item => (
          <a key={item.label} href="#" className={`sidebar__link ${item.active ? 'sidebar__link--active' : ''}`}>
            <span className="sidebar__link-icon">{item.icon}</span>
            <span>{item.label}</span>
          </a>
        ))}
      </nav>
      <div className="sidebar__profile">
        <div className="sidebar__avatar">JD</div>
        <div className="sidebar__user">
          <span className="sidebar__name">Jane Doe</span>
          <span className="sidebar__email">jane@nexbank.io</span>
        </div>
      </div>
    </aside>
  );
}
