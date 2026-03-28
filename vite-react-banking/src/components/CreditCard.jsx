import './CreditCard.css';

export default function CreditCard({ number, holder, expiry, type }) {
  const masked = `•••• •••• •••• ${number.slice(-4)}`;
  return (
    <div className={`credit-card credit-card--${type}`}>
      <div className="credit-card__chip">
        <div className="credit-card__chip-lines"></div>
      </div>
      <p className="credit-card__number">{masked}</p>
      <div className="credit-card__bottom">
        <div>
          <span className="credit-card__label">Card Holder</span>
          <span className="credit-card__value">{holder}</span>
        </div>
        <div>
          <span className="credit-card__label">Expires</span>
          <span className="credit-card__value">{expiry}</span>
        </div>
      </div>
      <div className="credit-card__brand">{type === 'visa' ? 'VISA' : 'MC'}</div>
    </div>
  );
}
