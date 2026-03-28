import Sidebar from './components/Sidebar'
import BalanceCard from './components/BalanceCard'
import TransactionList from './components/TransactionList'
import QuickAction from './components/QuickAction'
import CreditCard from './components/CreditCard'
import './App.css'

const balanceCards = [
  { title: 'Total Balance', amount: 84250.45, change: 12.5, icon: '💰', trend: 'up' },
  { title: 'Monthly Income', amount: 12400, change: 8.2, icon: '📈', trend: 'up' },
  { title: 'Monthly Spending', amount: 4320, change: 3.1, icon: '📉', trend: 'down' },
  { title: 'Savings Goal', amount: 25000, change: 65, icon: '🎯', trend: 'up' },
];

const transactions = [
  { id: 1, name: 'Salary Deposit', amount: 8200, type: 'deposit', date: 'Mar 28, 2026' },
  { id: 2, name: 'Netflix Subscription', amount: 15.99, type: 'payment', date: 'Mar 27, 2026' },
  { id: 3, name: 'Transfer to Savings', amount: 2000, type: 'transfer', date: 'Mar 26, 2026' },
  { id: 4, name: 'ATM Withdrawal', amount: 500, type: 'withdrawal', date: 'Mar 25, 2026' },
  { id: 5, name: 'Freelance Payment', amount: 3500, type: 'deposit', date: 'Mar 24, 2026' },
  { id: 6, name: 'Grocery Store', amount: 127.50, type: 'payment', date: 'Mar 23, 2026' },
];

const quickActions = [
  { icon: '💸', label: 'Send', color: '#6366f1' },
  { icon: '📥', label: 'Receive', color: '#22c55e' },
  { icon: '💳', label: 'Pay Bills', color: '#f59e0b' },
  { icon: '🔄', label: 'Exchange', color: '#3b82f6' },
  { icon: '📊', label: 'Analytics', color: '#ec4899' },
];

function App() {
  return (
    <div className="app-layout">
      <Sidebar />
      <main className="main-content">
        <header className="main-header">
          <div>
            <h1 className="main-title">Good Morning, Jane 👋</h1>
            <p className="main-subtitle">Here's what's happening with your finances today.</p>
          </div>
          <div className="header-actions">
            <button className="notification-btn" aria-label="Notifications">🔔</button>
          </div>
        </header>

        <section className="balance-grid">
          {balanceCards.map((card, i) => (
            <BalanceCard key={i} {...card} />
          ))}
        </section>

        <section className="cards-section">
          <h2 className="section-title">My Cards</h2>
          <div className="cards-scroll">
            <CreditCard number="4532789012341234" holder="JANE DOE" expiry="09/28" type="visa" />
            <CreditCard number="5412345678909876" holder="JANE DOE" expiry="03/27" type="mastercard" />
          </div>
        </section>

        <section className="quick-actions-section">
          <h2 className="section-title">Quick Actions</h2>
          <div className="quick-actions-grid">
            {quickActions.map((qa, i) => (
              <QuickAction key={i} {...qa} />
            ))}
          </div>
        </section>

        <TransactionList transactions={transactions} />
      </main>
    </div>
  );
}

export default App
