import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { useTheme } from '../../context/ThemeContext';

const COLORS = ['#7c3aed', '#10b981', '#f59e0b', '#f43f5e', '#3b82f6', '#a78bfa', '#fb7185', '#34d399'];

const SpendingByCategory = ({ transactions }) => {
    const { theme } = useTheme();
    const isDark = theme === 'dark';

    const tooltipStyle = {
        backgroundColor: isDark ? 'rgba(22, 22, 37, 0.95)' : 'rgba(255, 255, 255, 0.95)',
        border: `1px solid ${isDark ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.1)'}`,
        borderRadius: '8px',
        color: isDark ? '#f1f1f4' : '#1a1a2e',
    };
    const labelColor = isDark ? '#a0a0b8' : '#4a4a6a';
    // Calculate spending per category
    const categoryData = transactions
        .filter((t) => t.type === 'expense')
        .reduce((acc, t) => {
            const existing = acc.find((item) => item.name === t.category);
            if (existing) {
                existing.value += Number(t.amount);
            } else {
                acc.push({ name: t.category, value: Number(t.amount) });
            }
            return acc;
        }, []);

    if (categoryData.length === 0) {
        return <div className="empty-state"><p>No expense data to display</p></div>;
    }

    return (
        <div className="card">
            <h3 style={{ marginBottom: '16px', fontSize: '1rem', color: labelColor, fontWeight: 600 }}>
                Spending by Category
            </h3>
            <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                    <Pie
                        data={categoryData}
                        cx="50%"
                        cy="50%"
                        labelLine={false}
                        outerRadius={100}
                        dataKey="value"
                        label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                        stroke={isDark ? 'rgba(15,15,26,0.6)' : 'rgba(255,255,255,0.8)'}
                        strokeWidth={2}
                    >
                        {categoryData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                        ))}
                    </Pie>
                    <Tooltip
                        formatter={(value) => `₹${value.toLocaleString('en-IN')}`}
                        contentStyle={tooltipStyle}
                        itemStyle={{ color: isDark ? '#f1f1f4' : '#1a1a2e' }}
                    />
                    <Legend wrapperStyle={{ color: labelColor, fontSize: '0.82rem' }} />
                </PieChart>
            </ResponsiveContainer>
        </div>
    );
};

export default SpendingByCategory;
