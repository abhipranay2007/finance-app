import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import useTransactions from '../../hooks/useTransactions';
import useCurrency from '../../hooks/useCurrency';
import { formatCurrency } from '../../utils/currencyFormatter';
import SpendingByCategory from '../../components/Charts/SpendingByCategory';
import MonthlyTrend from '../../components/Charts/MonthlyTrend';
import IncomeVsExpense from '../../components/Charts/IncomeVsExpense';
import './Analytics.css';

const POPULAR_CURRENCIES = ['USD', 'EUR', 'GBP', 'JPY', 'AUD', 'CAD'];

const Analytics = () => {
    const { transactions } = useTransactions();
    const { convert, rates, loading: ratesLoading } = useCurrency();

    // Currency converter state
    const [convertAmount, setConvertAmount] = useState(1000);
    const [targetCurrency, setTargetCurrency] = useState('USD');

    const totalIncome = useMemo(() => {
        return transactions
            .filter((t) => t.type === 'income')
            .reduce((sum, t) => sum + Number(t.amount), 0);
    }, [transactions]);

    const totalExpenses = useMemo(() => {
        return transactions
            .filter((t) => t.type === 'expense')
            .reduce((sum, t) => sum + Number(t.amount), 0);
    }, [transactions]);

    const netBalance = totalIncome - totalExpenses;

    const topCategory = useMemo(() => {
        const cats = {};
        transactions
            .filter((t) => t.type === 'expense')
            .forEach((t) => {
                cats[t.category] = (cats[t.category] || 0) + Number(t.amount);
            });
        const sorted = Object.entries(cats).sort((a, b) => b[1] - a[1]);
        return sorted.length > 0 ? `${sorted[0][0]} (${formatCurrency(sorted[0][1])})` : 'N/A';
    }, [transactions]);

    const convertedValue = convert(Number(convertAmount), targetCurrency);

    return (
        <div className="container analytics-page">
            <h1 className="page-title">Analytics</h1>

            {/* Summary Metrics */}
            <div className="metrics-row">
                <motion.div className="metric-card" initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }}>
                    <div className="metric-label">Total Income</div>
                    <div className="metric-value text-income">{formatCurrency(totalIncome)}</div>
                </motion.div>
                <motion.div className="metric-card" initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 }}>
                    <div className="metric-label">Total Expenses</div>
                    <div className="metric-value text-expense">{formatCurrency(totalExpenses)}</div>
                </motion.div>
                <motion.div className="metric-card" initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
                    <div className="metric-label">Net Balance</div>
                    <div className={`metric-value ${netBalance >= 0 ? 'text-income' : 'text-expense'}`}>
                        {formatCurrency(netBalance)}
                    </div>
                </motion.div>
                <motion.div className="metric-card" initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }}>
                    <div className="metric-label">Top Category</div>
                    <div className="metric-value" style={{ fontSize: '0.95rem' }}>{topCategory}</div>
                </motion.div>
            </div>

            {/* Charts */}
            <div className="charts-grid">
                <SpendingByCategory transactions={transactions} />
                <IncomeVsExpense transactions={transactions} />
            </div>

            <div className="chart-full">
                <MonthlyTrend transactions={transactions} />
            </div>

            {/* Currency Converter */}
            <motion.div
                className="currency-converter"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
            >
                <h3>💱 Currency Converter (INR)</h3>
                <div className="converter-row">
                    <input
                        type="number"
                        value={convertAmount}
                        onChange={(e) => setConvertAmount(e.target.value)}
                        placeholder="Amount in ₹"
                        id="converter-amount"
                    />
                    <span>→</span>
                    <select
                        value={targetCurrency}
                        onChange={(e) => setTargetCurrency(e.target.value)}
                        id="converter-currency"
                    >
                        {POPULAR_CURRENCIES.map((c) => (
                            <option key={c} value={c}>{c}</option>
                        ))}
                    </select>
                </div>
                {ratesLoading ? (
                    <p className="loading">Loading rates...</p>
                ) : convertedValue !== null ? (
                    <p className="converter-result">
                        {formatCurrency(convertAmount)} = {convertedValue.toFixed(2)} {targetCurrency}
                    </p>
                ) : (
                    <p style={{ color: '#b2bec3', marginTop: '8px' }}>Unable to fetch rates right now</p>
                )}
            </motion.div>
        </div>
    );
};

export default Analytics;
