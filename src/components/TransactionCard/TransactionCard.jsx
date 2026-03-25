import { format } from 'date-fns';
import { MdEdit, MdDelete } from 'react-icons/md';
import { formatCurrency } from '../../utils/currencyFormatter';
import './TransactionCard.css';

const TransactionCard = ({ transaction, onEdit, onDelete }) => {
    const { id, title, amount, category, type, date, recurring } = transaction;

    return (
        <div className={`transaction-card ${recurring ? 'recurring' : ''}`}>
            <div className="tx-left">
                <span className="tx-title">{title}</span>
                <div className="tx-meta">
                    <span className={`badge badge-${type}`}>{type}</span>
                    <span>{category}</span>
                    <span>{format(new Date(date), 'dd MMM yyyy')}</span>
                    {recurring && <span className="badge badge-recurring">Recurring</span>}
                </div>
            </div>
            <div className="tx-right">
                <span className={`tx-amount ${type === 'income' ? 'text-income' : 'text-expense'}`}>
                    {type === 'income' ? '+' : '-'} {formatCurrency(amount)}
                </span>
                <div className="tx-actions">
                    <button title="Edit" onClick={() => onEdit(id)}>
                        <MdEdit />
                    </button>
                    <button className="delete-btn" title="Delete" onClick={() => onDelete(id)}>
                        <MdDelete />
                    </button>
                </div>
            </div>
        </div>
    );
};

export default TransactionCard;
