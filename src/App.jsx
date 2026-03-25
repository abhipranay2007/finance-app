import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { FinanceProvider } from './context/FinanceContext';
import { ThemeProvider, useTheme } from './context/ThemeContext';
import Navbar from './components/Navbar/Navbar';
import Dashboard from './pages/Dashboard/Dashboard';
import Transactions from './pages/Transactions/Transactions';
import AddTransaction from './pages/AddTransaction/AddTransaction';
import Budget from './pages/Budget/Budget';
import Analytics from './pages/Analytics/Analytics';
import './App.css';

function AppContent() {
    const { theme } = useTheme();

    return (
        <Router>
            <div className="app">
                <Navbar />
                <div className="app-content">
                    <Routes>
                        <Route path="/" element={<Navigate to="/dashboard" replace />} />
                        <Route path="/dashboard" element={<Dashboard />} />
                        <Route path="/transactions" element={<Transactions />} />
                        <Route path="/transactions/new" element={<AddTransaction />} />
                        <Route path="/transactions/edit/:id" element={<AddTransaction />} />
                        <Route path="/budget" element={<Budget />} />
                        <Route path="/analytics" element={<Analytics />} />
                    </Routes>
                </div>
                <ToastContainer
                    position="bottom-right"
                    autoClose={3000}
                    hideProgressBar={false}
                    closeOnClick
                    pauseOnHover
                    theme={theme}
                />
            </div>
        </Router>
    );
}

function App() {
    return (
        <ThemeProvider>
            <FinanceProvider>
                <AppContent />
            </FinanceProvider>
        </ThemeProvider>
    );
}

export default App;

