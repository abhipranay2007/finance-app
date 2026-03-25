import { useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { MdTrendingUp, MdTrendingDown, MdAccountBalance, MdCategory } from 'react-icons/md';
import useTransactions from '../../hooks/useTransactions';
import useBudget from '../../hooks/useBudget';
import { formatCurrency } from '../../utils/currencyFormatter';
import SpendingByCategory from '../../components/Charts/SpendingByCategory';
import BudgetCard from '../../components/BudgetCard/BudgetCard';
import TransactionCard from '../../components/TransactionCard/TransactionCard';
import './Dashboard.css';

const Dashboard = () => {
    const { transactions, deleteTransaction } = useTransactions();
    const { monthlyBudget, totalSpending, remainingBudget, percentUsed } = useBudget();
    const navigate = useNavigate();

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
        return sorted.length > 0 ? sorted[0][0] : 'N/A';
    }, [transactions]);

    const recentTransactions = transactions.slice(0, 5);

    const handleEdit = (id) => {
        navigate(`/transactions/edit/${id}`);
    };

    const handleDelete = (id) => {
        if (window.confirm('Are you sure you want to delete this transaction?')) {
            deleteTransaction(id);
        }
    };

    return (
        <div className="container dashboard">
            <h1 className="page-title">Dashboard</h1>

            {/* Summary Cards */}
            <div className="summary-cards">
                <motion.div
                    className="summary-card"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0 }}
                >
                    <div className="icon"><MdTrendingUp color="#00b894" /></div>
                    <div className="label">Total Income</div>
                    <div className="amount text-income">{formatCurrency(totalIncome)}</div>
                </motion.div>

                <motion.div
                    className="summary-card"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 }}
                >
                    <div className="icon"><MdTrendingDown color="#d63031" /></div>
                    <div className="label">Total Expenses</div>
                    <div className="amount text-expense">{formatCurrency(totalExpenses)}</div>
                </motion.div>

                <motion.div
                    className="summary-card"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                >
                    <div className="icon"><MdAccountBalance color="#6c5ce7" /></div>
                    <div className="label">Net Balance</div>
                    <div className={`amount ${netBalance >= 0 ? 'text-income' : 'text-expense'}`}>
                        {formatCurrency(netBalance)}
                    </div>
                </motion.div>

                <motion.div
                    className="summary-card"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                >
                    <div className="icon"><MdCategory color="#e17055" /></div>
                    <div className="label">Top Spending</div>
                    <div className="amount">{topCategory}</div>
                </motion.div>
            </div>

            {/* Budget + Chart */}
            <div className="dashboard-grid">
                <div>
                    <BudgetCard
                        monthlyBudget={monthlyBudget}
                        totalSpending={totalSpending}
                        remainingBudget={remainingBudget}
                        percentUsed={percentUsed}
                    />
                </div>
                <div>
                    <SpendingByCategory transactions={transactions} />
                </div>
            </div>

            {/* Recent Transactions */}
            <div className="recent-transactions" style={{ marginTop: '24px' }}>
                <h3>Recent Transactions</h3>
                {recentTransactions.length === 0 ? (
                    <div className="empty-state">
                        <p>No transactions yet. Add your first one!</p>
                    </div>
                ) : (
                    recentTransactions.map((t) => (
                        <TransactionCard
                            key={t.id}
                            transaction={t}
                            onEdit={handleEdit}
                            onDelete={handleDelete}
                        />
                    ))
                )}
            </div>
        </div>
    );
};

export default Dashboard;
