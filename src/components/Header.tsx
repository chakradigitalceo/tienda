import { Search, Bell, Calendar } from 'lucide-react';

const Header = () => {
    const today = new Date().toLocaleDateString('es-ES', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });

    return (
        <header className="header">
            <div style={{ position: 'relative', width: '400px' }}>
                <Search
                    size={18}
                    style={{
                        position: 'absolute',
                        left: '16px',
                        top: '50%',
                        transform: 'translateY(-50%)',
                        color: 'var(--text-dim)'
                    }}
                />
                <input
                    type="text"
                    placeholder="Buscar ventas, clientes..."
                    style={{
                        width: '100%',
                        background: 'var(--bg-card)',
                        border: '1px solid var(--border-subtle)',
                        borderRadius: '100px',
                        padding: '12px 12px 12px 48px',
                        color: 'var(--text-main)',
                        outline: 'none',
                        fontSize: '0.9rem'
                    }}
                />
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
                <div className="glass-pill">
                    <Calendar size={16} />
                    <span style={{ fontSize: '0.85rem' }}>{today}</span>
                </div>

                <button style={{
                    position: 'relative',
                    width: '44px',
                    height: '44px',
                    borderRadius: '12px',
                    background: 'var(--bg-card)',
                    border: '1px solid var(--border-subtle)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'var(--text-main)'
                }}>
                    <Bell size={20} />
                    <span style={{
                        position: 'absolute',
                        top: '10px',
                        right: '10px',
                        width: '8px',
                        height: '8px',
                        background: 'var(--error)',
                        borderRadius: '50%',
                        border: '2px solid var(--bg-card)'
                    }} />
                </button>
            </div>
        </header>
    );
};

export default Header;
