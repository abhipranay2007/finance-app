import { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { toast } from 'react-toastify';
import useTransactions from '../../hooks/useTransactions';
import useDebounce from '../../hooks/useDebounce';
import SearchBar from '../../components/SearchBar/SearchBar';
import Filters from '../../components/Filters/Filters';
import TransactionCard from '../../components/TransactionCard/TransactionCard';
import './Transactions.css';

const Transactions = () => {
    const { transactions, deleteTransaction } = useTransactions();
    const navigate = useNavigate();

    const [searchQuery, setSearchQuery] = useState('');
    const debouncedSearch = useDebounce(searchQuery, 300);

    const [filters, setFilters] = useState({
        category: 'All',
        type: 'All',
        dateFrom: '',
        dateTo: '',
        sortBy: 'date-desc',
    });

    // Filter, search, and sort transactions
    const filteredTransactions = useMemo(() => {
        let result = [...transactions];

        // Search by title or notes
        if (debouncedSearch) {
            const q = debouncedSearch.toLowerCase();
            result = result.filter(
                (t) =>
                    t.title.toLowerCase().includes(q) ||
                    (t.notes && t.notes.toLowerCase().includes(q))
            );
        }

        // Filter by category
        if (filters.category !== 'All') {
            result = result.filter((t) => t.category === filters.category);
        }

        // Filter by type
        if (filters.type !== 'All') {
            result = result.filter((t) => t.type === filters.type);
        }

        // Filter by date range
        if (filters.dateFrom) {
            result = result.filter((t) => t.date >= filters.dateFrom);
        }
        if (filters.dateTo) {
            result = result.filter((t) => t.date <= filters.dateTo);
        }

        // Sort
        switch (filters.sortBy) {
            case 'date-desc':
                result.sort((a, b) => new Date(b.date) - new Date(a.date));
                break;
            case 'date-asc':
                result.sort((a, b) => new Date(a.date) - new Date(b.date));
                break;
            case 'amount-desc':
                result.sort((a, b) => Number(b.amount) - Number(a.amount));
                break;
            case 'amount-asc':
                result.sort((a, b) => Number(a.amount) - Number(b.amount));
                break;
            case 'category':
                result.sort((a, b) => a.category.localeCompare(b.category));
                break;
            default:
                break;
        }

        return result;
    }, [transactions, debouncedSearch, filters]);

    const handleEdit = (id) => {
        navigate(`/transactions/edit/${id}`);
    };

    const handleDelete = (id) => {
        if (window.confirm('Delete this transaction?')) {
            deleteTransaction(id);
            toast.info('Transaction deleted');
        }
    };

    return (
        <div className="container transactions-page">
            <h1 className="page-title">Transactions</h1>

            <div className="toolbar">
                <SearchBar value={searchQuery} onChange={setSearchQuery} />
                <Filters filters={filters} onFilterChange={setFilters} />
            </div>

            <div className="list-header">
                <h3>All Transactions</h3>
                <span className="transactions-count">{filteredTransactions.length} results</span>
            </div>

            {filteredTransactions.length === 0 ? (
                <div className="empty-state">
                    <p>No transactions found. Try adjusting your filters or add a new transaction.</p>
                </div>
            ) : (
                <AnimatePresence>
                    {filteredTransactions.map((t) => (
                        <motion.div
                            key={t.id}
                            initial={{ opacity: 0, x: -10 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: 10 }}
                            transition={{ duration: 0.2 }}
                        >
                            <TransactionCard
                                transaction={t}
                                onEdit={handleEdit}
                                onDelete={handleDelete}
                            />
                        </motion.div>
                    ))}
                </AnimatePresence>
            )}
        </div>
    );
};

export default Transactions;
