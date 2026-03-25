import { createContext, useReducer, useEffect } from 'react';

export const FinanceContext = createContext();

// Load initial state from localStorage
const loadState = () => {
    try {
        const saved = localStorage.getItem('financeState');
        if (saved) {
            return JSON.parse(saved);
        }
    } catch (err) {
        console.error('Error loading state:', err);
    }
    return {
        transactions: [],
        monthlyBudget: 50000,
    };
};

// Reducer for managing finance state
const financeReducer = (state, action) => {
    switch (action.type) {
        case 'ADD_TRANSACTION':
            return {
                ...state,
                transactions: [action.payload, ...state.transactions],
            };
        case 'DELETE_TRANSACTION':
            return {
                ...state,
                transactions: state.transactions.filter((t) => t.id !== action.payload),
            };
        case 'UPDATE_TRANSACTION':
            return {
                ...state,
                transactions: state.transactions.map((t) =>
                    t.id === action.payload.id ? action.payload : t
                ),
            };
        case 'SET_BUDGET':
            return {
                ...state,
                monthlyBudget: action.payload,
            };
        default:
            return state;
    }
};

export const FinanceProvider = ({ children }) => {
    const [state, dispatch] = useReducer(financeReducer, null, loadState);

    // Save to localStorage whenever state changes
    useEffect(() => {
        localStorage.setItem('financeState', JSON.stringify(state));
    }, [state]);

    const addTransaction = (transaction) => {
        dispatch({ type: 'ADD_TRANSACTION', payload: transaction });
    };

    const deleteTransaction = (id) => {
        dispatch({ type: 'DELETE_TRANSACTION', payload: id });
    };

    const updateTransaction = (transaction) => {
        dispatch({ type: 'UPDATE_TRANSACTION', payload: transaction });
    };

    const setBudget = (amount) => {
        dispatch({ type: 'SET_BUDGET', payload: amount });
    };

    return (
        <FinanceContext.Provider
            value={{
                transactions: state.transactions,
                monthlyBudget: state.monthlyBudget,
                addTransaction,
                deleteTransaction,
                updateTransaction,
                setBudget,
            }}
        >
            {children}
        </FinanceContext.Provider>
    );
};
