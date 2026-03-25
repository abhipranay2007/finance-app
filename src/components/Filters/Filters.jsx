import './Filters.css';

const CATEGORIES = [
    'All',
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

const Filters = ({ filters, onFilterChange }) => {
    const handleChange = (key, value) => {
        onFilterChange({ ...filters, [key]: value });
    };

    return (
        <div className="filters">
            <div className="filter-group">
                <label>Category</label>
                <select
                    id="filter-category"
                    value={filters.category}
                    onChange={(e) => handleChange('category', e.target.value)}
                >
                    {CATEGORIES.map((cat) => (
                        <option key={cat} value={cat}>{cat}</option>
                    ))}
                </select>
            </div>

            <div className="filter-group">
                <label>Type</label>
                <select
                    id="filter-type"
                    value={filters.type}
                    onChange={(e) => handleChange('type', e.target.value)}
                >
                    <option value="All">All</option>
                    <option value="income">Income</option>
                    <option value="expense">Expense</option>
                </select>
            </div>

            <div className="filter-group">
                <label>From</label>
                <input
                    type="date"
                    id="filter-date-from"
                    value={filters.dateFrom}
                    onChange={(e) => handleChange('dateFrom', e.target.value)}
                />
            </div>

            <div className="filter-group">
                <label>To</label>
                <input
                    type="date"
                    id="filter-date-to"
                    value={filters.dateTo}
                    onChange={(e) => handleChange('dateTo', e.target.value)}
                />
            </div>

            <div className="filter-group">
                <label>Sort By</label>
                <select
                    id="filter-sort"
                    value={filters.sortBy}
                    onChange={(e) => handleChange('sortBy', e.target.value)}
                >
                    <option value="date-desc">Date (Newest)</option>
                    <option value="date-asc">Date (Oldest)</option>
                    <option value="amount-desc">Amount (High→Low)</option>
                    <option value="amount-asc">Amount (Low→High)</option>
                    <option value="category">Category (A-Z)</option>
                </select>
            </div>
        </div>
    );
};

export default Filters;
