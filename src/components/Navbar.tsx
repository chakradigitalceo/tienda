import { NavLink, useNavigate } from 'react-router-dom';
import { Home, History, LogOut } from 'lucide-react';
import { useChakra } from '../context/ChakraContext.tsx';

const Navbar = () => {
    const { logout, user } = useChakra();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <nav style={{
            background: 'rgba(10, 11, 16, 0.8)',
            backdropFilter: 'blur(10px)',
            borderBottom: '1px solid var(--glass-border)',
            padding: '1rem',
            position: 'sticky',
            top: 0,
            zIndex: 100
        }}>
            <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0 1rem' }}>
                <div style={{ display: 'flex', flexDirection: 'column' }}>
                    <span className="gradient-text" style={{ fontWeight: 800, fontSize: '1.2rem' }}>Chakra Link</span>
                    <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>{user?.storeName}</span>
                </div>

                <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'center' }}>
                    <NavLink to="/" style={({ isActive }) => ({ color: isActive ? 'var(--primary)' : 'var(--text-muted)' })}>
                        <Home size={22} />
                    </NavLink>
                    <NavLink to="/history" style={({ isActive }) => ({ color: isActive ? 'var(--primary)' : 'var(--text-muted)' })}>
                        <History size={22} />
                    </NavLink>
                    <button onClick={handleLogout} style={{ color: 'var(--error)', marginLeft: '0.5rem' }}>
                        <LogOut size={22} />
                    </button>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
