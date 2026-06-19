import React from 'react';
import { useExpenses } from '../context/ExpenseContext';
import StatCard from '../components/StatCard';
import { MdTrendingUp, MdTrendingDown, MdAccountBalance } from 'react-icons/md';
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';
import { Pie } from 'react-chartjs-2';

ChartJS.register(ArcElement, Tooltip, Legend);

const Dashboard = () => {
  const { transactions, getTotals } = useExpenses();
  const { income, expense, balance } = getTotals();

  const recentTransactions = transactions.slice(0, 5);

  const categories = ['Food', 'Travel', 'Shopping', 'Bills', 'Other'];
  const categoryTotals = categories.map(cat => {
    return transactions
      .filter(t => t.type === 'expense' && t.category === cat)
      .reduce((sum, t) => sum + Number(t.amount), 0);
  });

  const chartData = {
    labels: categories,
    datasets: [
      {
        data: categoryTotals,
        backgroundColor: ['#f43f5e', '#3b82f6', '#eab308', '#a855f7', '#64748b'],
        borderWidth: 1,
        borderColor: 'transparent'
      }
    ]
  };

  const hasExpenses = categoryTotals.some(val => val > 0);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '24px' }}>
        <StatCard title="Current Balance" value={balance} icon={<MdAccountBalance size={24} />} />
        <StatCard title="Total Income" value={income} type="income" icon={<MdTrendingUp size={24} />} />
        <StatCard title="Total Expense" value={expense} type="expense" icon={<MdTrendingDown size={24} />} />
      </div>

      <div className="dashboard-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px' }}>
        {/* Recent Transactions */}
        <div style={{ backgroundColor: 'var(--bg-secondary)', borderRadius: 'var(--radius)', border: '1px solid var(--border-color)', padding: '24px', boxShadow: 'var(--shadow)' }}>
          <h3 style={{ fontSize: '16px', fontWeight: '600', marginBottom: '16px' }}>Recent Transactions</h3>
          {recentTransactions.length === 0 ? (
            <p style={{ color: 'var(--text-secondary)', fontSize: '14px' }}>No transactions recorded.</p>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {recentTransactions.map((t) => (
                <div key={t.id} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '12px', border: '1px solid var(--border-color)', borderRadius: '8px', backgroundColor: 'var(--bg-primary)' }}>
                  <div>
                    <p style={{ fontSize: '14px', fontWeight: '500' }}>{t.title}</p>
                    <span style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>{t.category} • {t.date}</span>
                  </div>
                  <span style={{ fontSize: '14px', fontWeight: '600', color: t.type === 'income' ? 'var(--success)' : 'var(--danger)' }}>
                    {t.type === 'income' ? '+' : '-'}${Number(t.amount).toFixed(2)}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Pie Chart Section */}
        <div style={{ backgroundColor: 'var(--bg-secondary)', borderRadius: 'var(--radius)', border: '1px solid var(--border-color)', padding: '24px', boxShadow: 'var(--shadow)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
          <h3 style={{ fontSize: '16px', fontWeight: '600', marginBottom: '16px', alignSelf: 'flex-start' }}>Expense Structure</h3>
          {hasExpenses ? (
            <div style={{ width: '100%', maxWidth: '280px', maxHeight: '280px' }}>
              <Pie data={chartData} options={{ plugins: { legend: { position: 'bottom', labels: { color: 'gray' } } } }} />
            </div>
          ) : (
            <p style={{ color: 'var(--text-secondary)', fontSize: '14px' }}>No data to generate structural metrics.</p>
          )}
        </div>
      </div>
      <style>{`
        @media (max-width: 900px) {
          .dashboard-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  );
};

export default Dashboard;