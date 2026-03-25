import './SearchBar.css';

const SearchBar = ({ value, onChange, placeholder = 'Search transactions...' }) => {
    return (
        <div className="search-bar">
            <input
                type="text"
                value={value}
                onChange={(e) => onChange(e.target.value)}
                placeholder={placeholder}
                id="search-input"
            />
        </div>
    );
};

export default SearchBar;
