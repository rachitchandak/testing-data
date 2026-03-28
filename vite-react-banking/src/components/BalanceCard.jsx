import './BalanceCard.css';

export default function BalanceCard({ title, amount, change, icon, trend }) {
  return (
    <div className="balance-card">
      <div className="balance-card__header">
        <span className="balance-card__icon">{icon}</span>
        <span className={`balance-card__trend ${trend === 'up' ? 'trend-up' : 'trend-down'}`}>
          {trend === 'up' ? '↑' : '↓'} {change}%
        </span>
      </div>
      <p className="balance-card__title">{title}</p>
      <h2 className="balance-card__amount">${amount.toLocaleString()}</h2>
    </div>
  );
}
