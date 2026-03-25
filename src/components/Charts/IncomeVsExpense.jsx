import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { format, startOfMonth } from 'date-fns';
import { useTheme } from '../../context/ThemeContext';

const IncomeVsExpense = ({ transactions }) => {
    const { theme } = useTheme();
    const isDark = theme === 'dark';

    const tooltipStyle = {
        backgroundColor: isDark ? 'rgba(22, 22, 37, 0.95)' : 'rgba(255, 255, 255, 0.95)',
        border: `1px solid ${isDark ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.1)'}`,
        borderRadius: '8px',
        color: isDark ? '#f1f1f4' : '#1a1a2e',
    };
    const labelColor = isDark ? '#a0a0b8' : '#4a4a6a';
    const gridColor = isDark ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.08)';
    const axisColor = isDark ? '#6b6b82' : '#8888a0';

    // Group by month, sum income & expense separately
    const monthlyData = transactions.reduce((acc, t) => {
        const month = format(startOfMonth(new Date(t.date)), 'MMM yyyy');
        let existing = acc.find((item) => item.month === month);
        if (!existing) {
            existing = { month, income: 0, expense: 0, sortKey: new Date(t.date).getTime() };
            acc.push(existing);
        }
        if (t.type === 'income') {
            existing.income += Number(t.amount);
        } else {
            existing.expense += Number(t.amount);
        }
        return acc;
    }, []).sort((a, b) => a.sortKey - b.sortKey);

    if (monthlyData.length === 0) {
        return <div className="empty-state"><p>No data available</p></div>;
    }

    return (
        <div className="card">
            <h3 style={{ marginBottom: '16px', fontSize: '1rem', color: labelColor, fontWeight: 600 }}>
                Income vs Expense
            </h3>
            <ResponsiveContainer width="100%" height={300}>
                <BarChart data={monthlyData}>
                    <CartesianGrid strokeDasharray="3 3" stroke={gridColor} />
                    <XAxis dataKey="month" tick={{ fontSize: 12, fill: axisColor }} axisLine={{ stroke: gridColor }} />
                    <YAxis tick={{ fontSize: 12, fill: axisColor }} axisLine={{ stroke: gridColor }} />
                    <Tooltip
                        formatter={(value) => `₹${value.toLocaleString('en-IN')}`}
                        contentStyle={tooltipStyle}
                        itemStyle={{ color: isDark ? '#f1f1f4' : '#1a1a2e' }}
                    />
                    <Legend wrapperStyle={{ color: labelColor, fontSize: '0.82rem' }} />
                    <Bar dataKey="income" fill="#10b981" name="Income" radius={[6, 6, 0, 0]} />
                    <Bar dataKey="expense" fill="#f43f5e" name="Expense" radius={[6, 6, 0, 0]} />
                </BarChart>
            </ResponsiveContainer>
        </div>
    );
};

export default IncomeVsExpense;
