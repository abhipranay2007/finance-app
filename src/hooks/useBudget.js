import { useContext, useMemo } from 'react';
import { FinanceContext } from '../context/FinanceContext';
import { startOfMonth, endOfMonth, isWithinInterval } from 'date-fns';

/**
 * Custom hook for budget tracking calculations.
 */
const useBudget = () => {
    const context = useContext(FinanceContext);

    if (!context) {
        throw new Error('useBudget must be used within a FinanceProvider');
    }

    const { transactions, monthlyBudget, setBudget } = context;

    const currentMonthExpenses = useMemo(() => {
        const now = new Date();
        const monthStart = startOfMonth(now);
        const monthEnd = endOfMonth(now);

        return transactions
            .filter((t) => {
                const txDate = new Date(t.date);
                return (
                    t.type === 'expense' &&
                    isWithinInterval(txDate, { start: monthStart, end: monthEnd })
                );
            })
            .reduce((sum, t) => sum + Number(t.amount), 0);
    }, [transactions]);

    const remainingBudget = monthlyBudget - currentMonthExpenses;
    const percentUsed = monthlyBudget > 0 ? Math.round((currentMonthExpenses / monthlyBudget) * 100) : 0;

    return {
        monthlyBudget,
        setBudget,
        totalSpending: currentMonthExpenses,
        remainingBudget,
        percentUsed,
    };
};

export default useBudget;
