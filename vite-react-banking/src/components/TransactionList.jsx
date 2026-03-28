import './TransactionList.css';

const typeIcons = { deposit: '💰', withdrawal: '💸', transfer: '🔄', payment: '💳' };
const typeColors = { deposit: '#22c55e', withdrawal: '#ef4444', transfer: '#3b82f6', payment: '#f59e0b' };

export default function TransactionList({ transactions }) {
  return (
    <div className="tx-list">
      <div className="tx-list__header">
        <h3 className="tx-list__title">Recent Transactions</h3>
        <button className="tx-list__viewall">View All →</button>
      </div>
      <ul className="tx-list__items">
        {transactions.map(tx => (
          <li key={tx.id} className="tx-item">
            <div className="tx-item__icon" style={{ background: `${typeColors[tx.type]}20`, color: typeColors[tx.type] }}>
              {typeIcons[tx.type]}
            </div>
            <div className="tx-item__info">
              <span className="tx-item__name">{tx.name}</span>
              <span className="tx-item__date">{tx.date}</span>
            </div>
            <span className={`tx-item__amount ${tx.type === 'deposit' ? 'tx-positive' : 'tx-negative'}`}>
              {tx.type === 'deposit' ? '+' : '-'}${Math.abs(tx.amount).toLocaleString()}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
