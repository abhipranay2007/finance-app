import axios from 'axios';

const currencyApi = axios.create({
    baseURL: 'https://api.exchangerate-api.com/v4/latest',
});

/**
 * Fetches exchange rates for a given base currency.
 * @param {string} base - Base currency code (e.g., 'INR')
 * @returns {Promise<Object>} - Exchange rate data
 */
export const getExchangeRates = async (base = 'INR') => {
    try {
        const response = await currencyApi.get(`/${base}`);
        return response.data;
    } catch (error) {
        console.error('Error fetching exchange rates:', error);
        return null;
    }
};

export default currencyApi;
