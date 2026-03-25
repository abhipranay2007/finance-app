import { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { MdDashboard, MdReceipt, MdAddCircle, MdAccountBalanceWallet, MdBarChart, MdMenu, MdClose, MdLightMode, MdDarkMode } from 'react-icons/md';
import { useTheme } from '../../context/ThemeContext';
import './Navbar.css';

const Navbar = () => {
    const [menuOpen, setMenuOpen] = useState(false);
    const { theme, toggleTheme } = useTheme();

    const toggleMenu = () => setMenuOpen(!menuOpen);
    const closeMenu = () => setMenuOpen(false);

    return (
        <nav className="navbar">
            <div className="logo">
                💰 <span>Finance</span>Tracker
            </div>

            <div className="nav-right">
                <button className="theme-toggle" onClick={toggleTheme} title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}>
                    {theme === 'dark' ? <MdLightMode /> : <MdDarkMode />}
                </button>

                <button className="menu-toggle" onClick={toggleMenu}>
                    {menuOpen ? <MdClose /> : <MdMenu />}
                </button>
            </div>

            <div className={`nav-links ${menuOpen ? 'open' : ''}`}>
                <NavLink to="/dashboard" onClick={closeMenu}>
                    <MdDashboard /> Dashboard
                </NavLink>
                <NavLink to="/transactions" onClick={closeMenu}>
                    <MdReceipt /> Transactions
                </NavLink>
                <NavLink to="/transactions/new" onClick={closeMenu}>
                    <MdAddCircle /> Add New
                </NavLink>
                <NavLink to="/budget" onClick={closeMenu}>
                    <MdAccountBalanceWallet /> Budget
                </NavLink>
                <NavLink to="/analytics" onClick={closeMenu}>
                    <MdBarChart /> Analytics
                </NavLink>
            </div>
        </nav>
    );
};

export default Navbar;

