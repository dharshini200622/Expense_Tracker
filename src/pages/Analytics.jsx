import React from 'react';
import { useExpenses } from '../context/ExpenseContext';
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend } from 'chart.js';
import { Bar } from 'react-chartjs-2';

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

const Analytics = () => {
  const { transactions } = useExpenses();
  const categories = ['Food', 'Travel', 'Shopping', 'Bills', 'Other'];

  const summary = categories.map((cat) => {
    const alloc = transactions.filter((t) => t.category === cat);
    const inc = alloc.filter((t) => t.type === 'income').reduce((s, t) => s + Number(t.amount), 0);
    const exp = alloc.filter((t) => t.type === 'expense').reduce((s, t) => s + Number(t.amount), 0);
    return { name: cat, income: inc, expense: exp };
  });

  const barData = {
    labels: categories,
    datasets: [
      {
        label: 'Income',
        data: summary.map((s) => s.income),
        backgroundColor: '#10b981',
        borderRadius: 6
      },
      {
        label: 'Expense',
        data: summary.map((s) => s.expense),
        backgroundColor: '#ef4444',
        borderRadius: 6
      }
    ]
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { position: 'top', labels: { color: 'gray' } }
    },
    scales: {
      x: { grid: { display: false }, ticks: { color: 'gray' } },
      y: { ticks: { color: 'gray' } }
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      <div style={{ backgroundColor: 'var(--bg-secondary)', padding: '24px', borderRadius: 'var(--radius)', border: '1px solid var(--border-color)', boxShadow: 'var(--shadow)' }}>
        <h3 style={{ fontSize: '16px', fontWeight: '600', marginBottom: '20px' }}>Structured Category Breakdown Summary</h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '16px' }}>
          {summary.map((s) => (
            <div key={s.name} style={{ padding: '16px', borderRadius: '8px', border: '1px solid var(--border-color)', backgroundColor: 'var(--bg-primary)' }}>
              <p style={{ fontWeight: '600', fontSize: '14px', marginBottom: '8px' }}>{s.name}</p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', fontSize: '13px' }}>
                <span style={{ color: 'var(--success)' }}>In: ${s.income.toFixed(2)}</span>
                <span style={{ color: 'var(--danger)' }}>Out: ${s.expense.toFixed(2)}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div style={{ backgroundColor: 'var(--bg-secondary)', padding: '24px', borderRadius: 'var(--radius)', border: '1px solid var(--border-color)', boxShadow: 'var(--shadow)' }}>
        <h3 style={{ fontSize: '16px', fontWeight: '600', marginBottom: '20px' }}>Expense vs Income Comparison Chart</h3>
        <div style={{ height: '320px', position: 'relative' }}>
          <Bar data={barData} options={chartOptions} />
        </div>
      </div>
    </div>
  );
};

export default Analytics;