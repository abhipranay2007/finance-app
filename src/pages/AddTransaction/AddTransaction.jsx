import { useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { v4 as uuidv4 } from 'uuid';
import { toast } from 'react-toastify';
import { motion } from 'framer-motion';
import useTransactions from '../../hooks/useTransactions';
import './AddTransaction.css';

const CATEGORIES = [
    'Food',
    'Travel',
    'Rent',
    'Shopping',
    'Entertainment',
    'Health',
    'Utilities',
    'Subscriptions',
    'Salary',
    'Freelance',
    'Other',
];

// Yup validation schema
const schema = yup.object().shape({
    title: yup.string().required('Title is required').min(2, 'Title must be at least 2 characters'),
    amount: yup
        .number()
        .typeError('Amount must be a number')
        .positive('Amount must be positive')
        .required('Amount is required'),
    category: yup.string().required('Please select a category'),
    type: yup.string().oneOf(['income', 'expense']).required('Select a type'),
    date: yup.string().required('Date is required'),
    notes: yup.string(),
    recurring: yup.boolean(),
});

const AddTransaction = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { transactions, addTransaction, updateTransaction } = useTransactions();

    const isEditing = Boolean(id);

    const {
        register,
        handleSubmit,
        reset,
        formState: { errors },
    } = useForm({
        resolver: yupResolver(schema),
        defaultValues: {
            title: '',
            amount: '',
            category: 'Food',
            type: 'expense',
            date: new Date().toISOString().split('T')[0],
            notes: '',
            recurring: false,
        },
    });

    // Pre-fill form when editing
    useEffect(() => {
        if (isEditing) {
            const tx = transactions.find((t) => t.id === id);
            if (tx) {
                reset({
                    title: tx.title,
                    amount: tx.amount,
                    category: tx.category,
                    type: tx.type,
                    date: tx.date,
                    notes: tx.notes || '',
                    recurring: tx.recurring || false,
                });
            }
        }
    }, [id, isEditing, transactions, reset]);

    const onSubmit = (data) => {
        if (isEditing) {
            updateTransaction({ ...data, id });
            toast.success('Transaction updated!');
        } else {
            addTransaction({ ...data, id: uuidv4() });
            toast.success('Transaction added!');
        }
        navigate('/transactions');
    };

    return (
        <div className="container add-transaction">
            <h1 className="page-title">{isEditing ? 'Edit Transaction' : 'Add Transaction'}</h1>

            <motion.div
                className="form-card"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
            >
                <form onSubmit={handleSubmit(onSubmit)}>
                    <div className="form-group">
                        <label htmlFor="title">Title</label>
                        <input id="title" type="text" placeholder="e.g. Grocery shopping" {...register('title')} />
                        {errors.title && <p className="error-text">{errors.title.message}</p>}
                    </div>

                    <div className="form-row">
                        <div className="form-group">
                            <label htmlFor="amount">Amount (₹)</label>
                            <input id="amount" type="number" placeholder="0" {...register('amount')} />
                            {errors.amount && <p className="error-text">{errors.amount.message}</p>}
                        </div>

                        <div className="form-group">
                            <label htmlFor="date">Date</label>
                            <input id="date" type="date" {...register('date')} />
                            {errors.date && <p className="error-text">{errors.date.message}</p>}
                        </div>
                    </div>

                    <div className="form-row">
                        <div className="form-group">
                            <label htmlFor="category">Category</label>
                            <select id="category" {...register('category')}>
                                {CATEGORIES.map((cat) => (
                                    <option key={cat} value={cat}>{cat}</option>
                                ))}
                            </select>
                            {errors.category && <p className="error-text">{errors.category.message}</p>}
                        </div>

                        <div className="form-group">
                            <label htmlFor="type">Type</label>
                            <select id="type" {...register('type')}>
                                <option value="expense">Expense</option>
                                <option value="income">Income</option>
                            </select>
                            {errors.type && <p className="error-text">{errors.type.message}</p>}
                        </div>
                    </div>

                    <div className="form-group">
                        <label htmlFor="notes">Notes (optional)</label>
                        <textarea id="notes" placeholder="Add any notes..." {...register('notes')} />
                    </div>

                    <div className="form-group">
                        <label className="checkbox-group">
                            <input type="checkbox" {...register('recurring')} />
                            This is a recurring expense
                        </label>
                    </div>

                    <div className="form-actions">
                        <button type="submit" className="btn btn-primary">
                            {isEditing ? 'Update Transaction' : 'Add Transaction'}
                        </button>
                        <button type="button" className="btn btn-secondary" onClick={() => navigate('/transactions')}>
                            Cancel
                        </button>
                    </div>
                </form>
            </motion.div>
        </div>
    );
};

export default AddTransaction;
