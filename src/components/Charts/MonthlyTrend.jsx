import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { format, parseISO, startOfMonth } from 'date-fns';
import { useTheme } from '../../context/ThemeContext';

const MonthlyTrend = ({ transactions }) => {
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

    // Group expenses by month
    const monthlyData = transactions
        .filter((t) => t.type === 'expense')
        .reduce((acc, t) => {
            const month = format(startOfMonth(new Date(t.date)), 'MMM yyyy');
            const existing = acc.find((item) => item.month === month);
            if (existing) {
                existing.amount += Number(t.amount);
            } else {
                acc.push({ month, amount: Number(t.amount), sortKey: new Date(t.date).getTime() });
            }
            return acc;
        }, [])
        .sort((a, b) => a.sortKey - b.sortKey);

    if (monthlyData.length === 0) {
        return <div className="empty-state"><p>No spending trend data</p></div>;
    }

    return (
        <div className="card">
            <h3 style={{ marginBottom: '16px', fontSize: '1rem', color: labelColor, fontWeight: 600 }}>
                Monthly Spending Trend
            </h3>
            <ResponsiveContainer width="100%" height={300}>
                <LineChart data={monthlyData}>
                    <CartesianGrid strokeDasharray="3 3" stroke={gridColor} />
                    <XAxis dataKey="month" tick={{ fontSize: 12, fill: axisColor }} axisLine={{ stroke: gridColor }} />
                    <YAxis tick={{ fontSize: 12, fill: axisColor }} axisLine={{ stroke: gridColor }} />
                    <Tooltip
                        formatter={(value) => `₹${value.toLocaleString('en-IN')}`}
                        contentStyle={tooltipStyle}
                        itemStyle={{ color: '#a78bfa' }}
                    />
                    <Line
                        type="monotone"
                        dataKey="amount"
                        stroke="#7c3aed"
                        strokeWidth={2.5}
                        dot={{ fill: '#7c3aed', r: 4, strokeWidth: 0 }}
                        activeDot={{ r: 6, fill: '#a78bfa', stroke: '#7c3aed', strokeWidth: 2 }}
                    />
                </LineChart>
            </ResponsiveContainer>
        </div>
    );
};

export default MonthlyTrend;
