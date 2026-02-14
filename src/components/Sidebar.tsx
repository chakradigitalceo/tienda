import { NavLink } from 'react-router-dom';
import { LayoutDashboard, PlusCircle, History, User, Settings, LogOut, Sun, Moon, BarChart3 } from 'lucide-react';
import { useChakra } from '../context/ChakraContext.tsx';
import { motion } from 'framer-motion';
import logo from '../assets/logoxchakra.png';

const Sidebar = ({ isOpen, onClose }: { isOpen?: boolean, onClose?: () => void }) => {
    const { logout, user, theme, setTheme } = useChakra();

    const navItems = [
        { icon: LayoutDashboard, label: 'Dashboard', path: '/' },
        { icon: PlusCircle, label: 'Nueva Venta', path: '/new-sale' },
        { icon: History, label: 'Historial', path: '/history' },
        { icon: BarChart3, label: 'Reportes', path: '/reports' },
        { icon: User, label: 'Perfil', path: '/profile' },
        { icon: Settings, label: 'Ajustes', path: '/settings' },
    ];

    return (
        <>
            <div className={`sidebar-overlay ${isOpen ? 'open' : ''}`} onClick={onClose} />
            <aside className={`sidebar ${isOpen ? 'open' : ''}`}>
                <div style={{
                    display: 'flex',
                    flexDirection: 'column',
                    height: '100dvh', // Ajuste dinámico para móviles
                    padding: '2rem 1.5rem',
                    boxSizing: 'border-box'
                }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '2.5rem', padding: '0 8px' }}>
                        <img src={logo} alt="Logo" style={{ height: '48px', transform: 'translateX(-20px)', filter: theme === 'light' ? 'invert(1) brightness(0.8)' : 'invert(0)', transition: 'filter 0.3s ease, transform 0.3s ease' }} />
                    </div>

                    <nav style={{ display: 'flex', flexDirection: 'column', gap: '8px', flexGrow: 1 }}>
                        {navItems.map((item) => (
                            <NavLink
                                key={item.path}
                                to={item.path}
                                onClick={onClose}
                                style={{ textDecoration: 'none' }}
                            >
                                {({ isActive }) => (
                                    <motion.div
                                        whileHover={{ x: 4 }}
                                        style={{
                                            display: 'flex',
                                            alignItems: 'center',
                                            gap: '12px',
                                            padding: '12px 16px',
                                            borderRadius: '12px',
                                            background: isActive ? 'var(--glass-bg)' : 'transparent',
                                            color: isActive ? 'var(--text-main)' : 'var(--text-dim)',
                                            border: isActive ? '1px solid var(--border-subtle)' : '1px solid transparent',
                                            transition: 'var(--transition)',
                                            fontWeight: isActive ? 600 : 500
                                        }}
                                    >
                                        <item.icon size={20} />
                                        <span>{item.label}</span>
                                    </motion.div>
                                )}
                            </NavLink>
                        ))}
                    </nav>

                    <div style={{ marginTop: 'auto', borderTop: '1px solid var(--border-subtle)', paddingTop: '1.5rem', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                        <div
                            onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
                            style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '12px 16px', cursor: 'pointer', color: 'var(--text-dim)' }}
                        >
                            {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
                            <span>Modo {theme === 'dark' ? 'Claro' : 'Oscuro'}</span>
                        </div>
                        <div style={{ display: 'flex', gap: '12px', alignItems: 'center', padding: '12px 16px', marginBottom: '8px' }}>
                            <div style={{ width: '36px', height: '36px', borderRadius: '50%', background: 'var(--glass-bg)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 600 }}>
                                {user?.storeName.charAt(0)}
                            </div>
                            <div style={{ overflow: 'hidden' }}>
                                <p style={{ fontSize: '0.9rem', fontWeight: 600, whiteSpace: 'nowrap', textOverflow: 'ellipsis' }}>{user?.storeName}</p>
                                <p style={{ fontSize: '0.75rem', color: 'var(--text-dim)' }}>Plan Business</p>
                            </div>
                        </div>
                        <button
                            onClick={logout}
                            style={{
                                display: 'flex',
                                alignItems: 'center',
                                gap: '12px',
                                padding: '12px 16px',
                                width: '100%',
                                background: 'transparent',
                                border: 'none',
                                color: 'var(--error)',
                                cursor: 'pointer',
                                fontSize: '0.9rem',
                                fontWeight: 600
                            }}
                        >
                            <LogOut size={20} />
                            Cerrar Sesión
                        </button>
                    </div>
                </div>
            </aside>
        </>
    );
};

export default Sidebar;
