import { motion } from 'framer-motion';
import {
    Moon,
    Sun,
    Shield,
    Bell,
    Database,
    ChevronRight,
    Smartphone,
    Languages
} from 'lucide-react';
import { useChakra } from '../context/ChakraContext.tsx';
import { useToast } from '../context/ToastContext.tsx';


const Settings = () => {
    const { theme, setTheme, user } = useChakra();
    const { showToast } = useToast();

    const handleThemeToggle = () => {
        const newTheme = theme === 'dark' ? 'light' : 'dark';
        setTheme(newTheme);
        showToast({
            type: 'info',
            title: 'Tema actualizado',
            message: `Sistena cambiado a modo ${newTheme === 'dark' ? 'oscuro' : 'claro'}.`
        });
    };


    const sections = [
        {
            title: 'Personalización',
            items: [
                {
                    icon: theme === 'dark' ? Moon : Sun,
                    label: 'Tema visual',
                    description: `Actualmente en modo ${theme === 'dark' ? 'oscuro' : 'claro'}`,
                    action: handleThemeToggle,
                    control: (
                        <div style={{
                            width: '50px',
                            height: '26px',
                            background: theme === 'dark' ? 'var(--accent-blue)' : 'var(--text-dim)',
                            borderRadius: '100px',
                            padding: '3px',
                            cursor: 'pointer',
                            transition: 'var(--transition)',
                            position: 'relative'
                        }} onClick={(e) => { e.stopPropagation(); handleThemeToggle(); }}>
                            <motion.div
                                animate={{ x: theme === 'dark' ? 24 : 0 }}
                                style={{ width: '20px', height: '20px', background: 'white', borderRadius: '50%' }}
                            />
                        </div>
                    )
                },
                {
                    icon: Languages,
                    label: 'Idioma',
                    description: 'Español (Latinoamérica)',
                    action: null
                }
            ]
        },
        {
            title: 'Seguridad y Cuenta',
            items: [
                {
                    icon: Shield,
                    label: 'Autenticación en dos pasos',
                    description: 'Protege tu acceso con Chakra Security',
                    action: null
                },
                {
                    icon: Smartphone,
                    label: 'Dispositivos vinculados',
                    description: '2 dispositivos activos',
                    action: null
                }
            ]
        },
        {
            title: 'Datos e Inventario',
            items: [
                {
                    icon: Database,
                    label: 'Copia de seguridad',
                    description: 'Última copia: hace 2 horas',
                    action: null
                },
                {
                    icon: Bell,
                    label: 'Notificaciones de precios',
                    description: 'Alertar sobre variaciones inusuales',
                    action: null
                }
            ]
        }
    ];

    return (
        <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
        >
            <div style={{ marginBottom: '2.5rem' }}>
                <h2 style={{ fontSize: '2rem', marginBottom: '0.4rem' }}>Ajustes</h2>
                <p style={{ color: 'var(--text-muted)' }}>Gestiona tu cuenta, preferencias y configuraciones de la tienda.</p>
            </div>

            <div className="page-split-layout">
                <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                    {sections.map((section, sIdx) => (
                        <div key={sIdx}>
                            <h3 style={{ fontSize: '0.9rem', color: 'var(--text-dim)', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '1rem', fontWeight: 700 }}>
                                {section.title}
                            </h3>
                            <div className="premium-card" style={{ padding: '0' }}>
                                {section.items.map((item, iIdx) => (
                                    <div
                                        key={iIdx}
                                        onClick={() => item.action && item.action()}
                                        style={{
                                            display: 'flex',
                                            justifyContent: 'space-between',
                                            alignItems: 'center',
                                            padding: '1.5rem',
                                            borderBottom: iIdx === section.items.length - 1 ? 'none' : '1px solid var(--border-subtle)',
                                            cursor: item.action ? 'pointer' : 'default',
                                            transition: 'var(--transition)'
                                        }}
                                        className={item.action ? 'settings-item-hover' : ''}
                                    >
                                        <div style={{ display: 'flex', gap: '20px', alignItems: 'center' }}>
                                            <div style={{
                                                width: '44px',
                                                height: '44px',
                                                borderRadius: '12px',
                                                background: 'var(--bg-darkest)',
                                                display: 'flex',
                                                alignItems: 'center',
                                                justifyContent: 'center',
                                                color: 'var(--text-main)',
                                                border: '1px solid var(--border-subtle)'
                                            }}>
                                                <item.icon size={20} />
                                            </div>
                                            <div>
                                                <p style={{ fontWeight: 600, fontSize: '1rem' }}>{item.label}</p>
                                                <p style={{ fontSize: '0.85rem', color: 'var(--text-dim)' }}>{item.description}</p>
                                            </div>
                                        </div>
                                        <div>
                                            {item.control ? item.control : (
                                                <ChevronRight size={18} color="var(--text-dim)" />
                                            )}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                    <div className="premium-card" style={{ textAlign: 'center', background: 'var(--bg-darkest)' }}>
                        <div style={{
                            width: '80px',
                            height: '80px',
                            borderRadius: '50%',
                            background: 'linear-gradient(45deg, var(--accent-blue), var(--accent-purple))',
                            margin: '0 auto 1.5rem',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            fontSize: '2rem',
                            fontWeight: 800,
                            color: 'white'
                        }}>
                            {user?.storeName.charAt(0)}
                        </div>
                        <h3 style={{ fontSize: '1.4rem', marginBottom: '0.5rem' }}>{user?.storeName}</h3>
                        <p style={{ color: 'var(--text-dim)', fontSize: '0.9rem', marginBottom: '2rem' }}>Plan Business • ID: {user?.id}</p>

                        <button className="btn-ghost" style={{ width: '100%', marginBottom: '1rem' }}>Ver Perfil Público</button>
                        <button className="btn-premium" style={{ width: '100%' }}>Actualizar Plan</button>
                    </div>

                    <div className="premium-card" style={{ background: 'var(--error)10', border: '1px solid var(--error)22' }}>
                        <h3 style={{ fontSize: '1.1rem', color: 'var(--error)', marginBottom: '1rem' }}>Zona de Peligro</h3>
                        <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '1.5rem' }}>Eliminar esta cuenta borrará todos los datos de ventas e historial de forma permanente.</p>
                        <button style={{ color: 'var(--error)', fontWeight: 600, border: '1px solid var(--error)22', padding: '10px', borderRadius: '12px', width: '100%', background: 'transparent' }}>Cerrar Cuenta</button>
                    </div>
                </div>
            </div>

            <style>{`
                .settings-item-hover:hover {
                    background: var(--bg-card-hover) !important;
                }
            `}</style>
        </motion.div>
    );
};

export default Settings;
