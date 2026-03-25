import { formatCurrency } from '../../utils/currencyFormatter';
import './BudgetCard.css';

const BudgetCard = ({ monthlyBudget, totalSpending, remainingBudget, percentUsed }) => {
    const getBarClass = () => {
        if (percentUsed >= 90) return 'danger';
        if (percentUsed >= 70) return 'warning';
        return 'safe';
    };

    return (
        <div className="budget-card">
            <h3>Monthly Budget Overview</h3>
            <div className="budget-stats">
                <div className="budget-stat">
                    <span className="label">Budget</span>
                    <span className="value">{formatCurrency(monthlyBudget)}</span>
                </div>
                <div className="budget-stat">
                    <span className="label">Spent</span>
                    <span className="value text-expense">{formatCurrency(totalSpending)}</span>
                </div>
                <div className="budget-stat">
                    <span className="label">Remaining</span>
                    <span className={`value ${remainingBudget >= 0 ? 'text-income' : 'text-expense'}`}>
                        {formatCurrency(Math.abs(remainingBudget))}
                        {remainingBudget < 0 && ' over'}
                    </span>
                </div>
            </div>
            <div className="progress-bar-bg">
                <div
                    className={`progress-bar-fill ${getBarClass()}`}
                    style={{ width: `${Math.min(percentUsed, 100)}%` }}
                />
            </div>
            <p className="percent-text">{percentUsed}% used</p>
        </div>
    );
};

export default BudgetCard;
