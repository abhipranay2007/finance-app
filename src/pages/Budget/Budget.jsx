import { useState, useMemo } from 'react';
import { toast } from 'react-toastify';
import { motion } from 'framer-motion';
import useBudget from '../../hooks/useBudget';
import useTransactions from '../../hooks/useTransactions';
import BudgetCard from '../../components/BudgetCard/BudgetCard';
import { formatCurrency } from '../../utils/currencyFormatter';
import './Budget.css';

const Budget = () => {
    const { monthlyBudget, setBudget, totalSpending, remainingBudget, percentUsed } = useBudget();
    const { transactions } = useTransactions();
    const [budgetInput, setBudgetInput] = useState(monthlyBudget);

    const handleSaveBudget = () => {
        const amount = Number(budgetInput);
        if (amount > 0) {
            setBudget(amount);
            toast.success('Budget updated!');
        } else {
            toast.error('Please enter a valid budget amount');
        }
    };

    // Category-wise breakdown for current month expenses
    const categoryBreakdown = useMemo(() => {
        const cats = {};
        transactions
            .filter((t) => t.type === 'expense')
            .forEach((t) => {
                cats[t.category] = (cats[t.category] || 0) + Number(t.amount);
            });

        return Object.entries(cats)
            .sort((a, b) => b[1] - a[1])
            .map(([name, amount]) => ({ name, amount }));
    }, [transactions]);

    return (
        <div className="container budget-page">
            <h1 className="page-title">Budget</h1>

            <motion.div
                className="budget-form"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
            >
                <h3>Set Monthly Budget</h3>
                <div className="input-row">
                    <input
                        type="number"
                        id="budget-input"
                        value={budgetInput}
                        onChange={(e) => setBudgetInput(e.target.value)}
                        placeholder="Enter monthly budget (₹)"
                    />
                    <button className="btn btn-primary" onClick={handleSaveBudget}>
                        Save
                    </button>
                </div>
            </motion.div>

            <BudgetCard
                monthlyBudget={monthlyBudget}
                totalSpending={totalSpending}
                remainingBudget={remainingBudget}
                percentUsed={percentUsed}
            />

            <motion.div
                className="category-breakdown"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                style={{ marginTop: '24px' }}
            >
                <h3>Category-wise Spending</h3>
                {categoryBreakdown.length === 0 ? (
                    <div className="empty-state"><p>No expenses recorded yet</p></div>
                ) : (
                    categoryBreakdown.map((cat) => (
                        <div className="category-row" key={cat.name}>
                            <span className="cat-name">{cat.name}</span>
                            <span className="cat-amount">{formatCurrency(cat.amount)}</span>
                        </div>
                    ))
                )}
            </motion.div>
        </div>
    );
};

export default Budget;
