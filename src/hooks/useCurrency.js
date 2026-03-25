import { useState, useEffect } from 'react';
import { getExchangeRates } from '../services/api';
import { formatCurrency } from '../utils/currencyFormatter';

/**
 * Custom hook for currency formatting and exchange rate conversion.
 */
const useCurrency = () => {
    const [rates, setRates] = useState(null);
    const [loading, setLoading] = useState(false);

    const fetchRates = async () => {
        setLoading(true);
        const data = await getExchangeRates('INR');
        if (data && data.rates) {
            setRates(data.rates);
        }
        setLoading(false);
    };

    useEffect(() => {
        fetchRates();
    }, []);

    const convert = (amount, toCurrency) => {
        if (!rates || !rates[toCurrency]) return null;
        return amount * rates[toCurrency];
    };

    return {
        formatCurrency,
        convert,
        rates,
        loading,
    };
};

export default useCurrency;
