import { useChakra } from '../context/ChakraContext.tsx';
import { motion } from 'framer-motion';
import {
    Plus,
    TrendingUp,
    ArrowUpRight,
    Clock,
    Smartphone,
    MoreVertical,
    DollarSign,
    Users
} from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import useBreakpoint from '../hooks/useBreakpoint';
import { useToast } from '../context/ToastContext.tsx';


const Dashboard = () => {
    const { activeOrder, sales } = useChakra();
    const navigate = useNavigate();
    const { isMobile } = useBreakpoint();
    const { showToast } = useToast();

    const totalToday = sales
        .filter(s => new Date(s.createdAt).toDateString() === new Date().toDateString())
        .reduce((sum, s) => sum + s.totalAmount, 0);

    const pendingOrders = sales.filter(s => s.status === 'pending' || s.status === 'confirmed');
    const totalSalesVolume = sales.reduce((sum, s) => s.status === 'paid' ? sum + s.totalAmount : sum, 0);

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
        >
            {/* Top Stats Grid */}
            <div className="grid-cols-4" style={{ marginBottom: '2rem' }}>
                <div className="premium-card">
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
                        <div style={{ width: '40px', height: '40px', borderRadius: '12px', background: 'rgba(34, 197, 94, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--success)' }}>
                            <TrendingUp size={20} />
                        </div>
                        <span style={{ fontSize: '0.75rem', color: 'var(--success)', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '4px' }}>
                            +12.5% <ArrowUpRight size={14} />
                        </span>
                    </div>
                    <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: '2px' }}>Ventas Hoy</p>
                    <h3 style={{ fontSize: '1.25rem' }}>${totalToday.toLocaleString()}</h3>
                </div>

                <div className="premium-card">
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
                        <div style={{ width: '40px', height: '40px', borderRadius: '12px', background: 'rgba(250, 204, 21, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--warning)' }}>
                            <Clock size={20} />
                        </div>
                    </div>
                    <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: '2px' }}>Pendientes</p>
                    <h3 style={{ fontSize: '1.25rem' }}>{pendingOrders.length}</h3>
                </div>

                <div className="premium-card">
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
                        <div style={{ width: '40px', height: '40px', borderRadius: '12px', background: 'rgba(61, 139, 255, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--accent-blue)' }}>
                            <DollarSign size={20} />
                        </div>
                    </div>
                    <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: '2px' }}>Total</p>
                    <h3 style={{ fontSize: '1.25rem' }}>${totalSalesVolume.toLocaleString()}</h3>
                </div>

                <div className="premium-card">
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
                        <div style={{ width: '40px', height: '40px', borderRadius: '12px', background: 'rgba(168, 85, 247, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--accent-purple)' }}>
                            <Users size={20} />
                        </div>
                    </div>
                    <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: '2px' }}>Clientes</p>
                    <h3 style={{ fontSize: '1.25rem' }}>42</h3>
                </div>
            </div>

            <div className={` ${isMobile ? 'mobile' : 'page-split-layout'}`}>
                {/* Left Column: Active Order & History */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>

                    {/* Active Order Card */}
                    <div className="premium-card" style={{ padding: '1.5rem', border: '1px solid var(--border-subtle)', background: 'var(--bg-card)' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem', gap: '1rem' }}>
                            <div>
                                <h3 style={{ fontSize: '1.4rem' }}>Coordinación de Pagos</h3>
                                <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Ventas pendientes de validación por agricultor</p>
                            </div>
                            <Link to="/new-sale" className="btn-premium">
                                <Plus size={20} /> Nueva Venta
                            </Link>
                        </div>

                        {activeOrder ? (
                            <motion.div
                                layoutId={activeOrder.id}
                                onClick={() => navigate(`/order/${activeOrder.id}`)}
                                style={{
                                    background: 'var(--bg-darkest)',
                                    borderRadius: '20px',
                                    padding: '1.5rem',
                                    border: '1px solid var(--border-subtle)',
                                    cursor: 'pointer',
                                    position: 'relative',
                                    overflow: 'hidden'
                                }}
                            >
                                <div style={{ position: 'absolute', left: 0, top: 0, bottom: 0, width: '4px', background: 'var(--accent-blue)' }} />

                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1.5rem' }}>
                                    <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                                        <div style={{ width: '40px', height: '40px', borderRadius: '10px', background: 'var(--bg-card-hover)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                            <Smartphone size={20} color="var(--accent-blue)" />
                                        </div>
                                        <div>
                                            <h4 style={{ fontSize: '1.1rem' }}>{activeOrder.farmerName}</h4>
                                            <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Mesa/ID: {activeOrder.farmerId}</p>
                                        </div>
                                    </div>
                                    <div style={{ textAlign: 'right' }}>
                                        <h3 style={{ color: 'var(--accent-blue)' }}>${activeOrder.totalAmount.toFixed(2)}</h3>
                                        <p style={{ fontSize: '0.8rem', color: 'var(--warning)', display: 'flex', alignItems: 'center', gap: '4px', justifyContent: 'flex-end' }}>
                                            <Clock size={14} /> Esperando Pago
                                        </p>
                                    </div>
                                </div>

                                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(130px, 1fr))', gap: '0.75rem' }}>
                                    {activeOrder.items.slice(0, 3).map((item, i) => (
                                        <div key={i} style={{ background: 'var(--bg-card)', padding: '10px', borderRadius: '12px', border: '1px solid var(--border-subtle)', minWidth: 0 }}>
                                            <p style={{ fontSize: '0.7rem', color: 'var(--text-muted)', marginBottom: '2px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{item.name}</p>
                                            <p style={{ fontSize: '0.85rem', fontWeight: 600 }}>{item.quantity} {item.quantity === 1 ? 'unidad' : 'unidades'}</p>
                                        </div>
                                    ))}
                                </div>
                            </motion.div>
                        ) : (
                            <div style={{ textAlign: 'center', padding: '4rem 0', background: 'var(--bg-darkest)', borderRadius: '20px', border: '1px dashed var(--border-subtle)' }}>
                                <Smartphone size={40} style={{ color: 'var(--text-dim)', marginBottom: '1rem' }} />
                                <p style={{ color: 'var(--text-muted)' }}>No hay pedidos activos vinculados</p>
                            </div>
                        )}
                    </div>

                    {/* Recent Activities Table (Matching User Image table style) */}
                    <div className="premium-card">
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                            <h3 style={{ fontSize: '1.2rem' }}>Transacciones Recientes</h3>
                            <Link to="/history" style={{ fontSize: '0.85rem', color: 'var(--accent-blue)', textDecoration: 'none' }}>Ver todo</Link>
                        </div>

                        <div className="table-container">
                            <table className="premium-table">
                                <thead>
                                    <tr>
                                        <th>CLIENTE</th>
                                        <th>FECHA</th>
                                        <th>MONTO</th>
                                        <th>ESTADO</th>
                                        <th></th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {sales.slice(0, 5).map((sale) => (
                                        <tr key={sale.id} onClick={() => navigate(`/order/${sale.id}`)} style={{ cursor: 'pointer' }}>
                                            <td>
                                                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                                                    <div style={{ width: '32px', height: '32px', borderRadius: '50%', background: 'var(--bg-card-hover)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.8rem' }}>
                                                        {sale.farmerName.charAt(0)}
                                                    </div>
                                                    <span style={{ fontWeight: 600, fontSize: '0.9rem' }}>{sale.farmerName}</span>
                                                </div>
                                            </td>
                                            <td style={{ color: 'var(--text-muted)' }}>
                                                {new Date(sale.createdAt).toLocaleDateString()}
                                            </td>
                                            <td style={{ fontWeight: 700, color: 'var(--text-main)' }}>
                                                ${sale.totalAmount?.toFixed(2)}
                                            </td>
                                            <td>
                                                <span style={{
                                                    fontSize: '0.75rem',
                                                    padding: '6px 10px',
                                                    borderRadius: '8px',
                                                    background: sale.status === 'paid' ? 'rgba(34, 197, 94, 0.08)' : 'rgba(250, 204, 21, 0.08)',
                                                    color: sale.status === 'paid' ? 'var(--success)' : 'var(--warning)',
                                                    fontWeight: 700
                                                }}>
                                                    {sale.status === 'paid' ? 'Pagado' : 'Pendiente'}
                                                </span>
                                            </td>
                                            <td style={{ textAlign: 'right' }}>
                                                <button className="icon-btn" style={{ background: 'transparent', border: 'none' }}><MoreVertical size={16} /></button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>

                {/* Right Column: Mini Stats & Quick Actions */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>

                    <div className="premium-card" style={{ padding: '1.25rem', background: 'var(--bg-darkest)', border: '1px solid var(--accent-blue)', position: 'relative', overflow: 'hidden' }}>
                        <div style={{ position: 'absolute', top: '-50px', right: '-50px', width: '150px', height: '150px', background: 'var(--accent-blue)', filter: 'blur(80px)', opacity: 0.15 }}></div>

                        <h3 style={{ fontSize: '1.1rem', marginBottom: '1rem' }}>Riesgo & Scoring</h3>
                        <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '1rem' }}>
                            Conectando transacciones con salud de campaña. <span style={{ color: 'var(--accent-blue)' }}>Score Prom.: 850</span>.
                        </p>
                        <div style={{ height: '80px', width: '100%', background: 'rgba(61, 139, 255, 0.05)', borderRadius: '12px', border: '1px solid rgba(61, 139, 255, 0.2)', display: 'flex', alignItems: 'flex-end', padding: '8px', gap: '4px' }}>
                            {[40, 60, 45, 70, 85, 65, 90].map((h, i) => (
                                <motion.div
                                    key={i}
                                    initial={{ height: 0 }}
                                    animate={{ height: `${h}%` }}
                                    transition={{ delay: i * 0.1 }}
                                    style={{ flex: 1, background: 'var(--accent-blue)', borderRadius: '4px 4px 0 0', opacity: i === 6 ? 1 : 0.4 }}
                                />
                            ))}
                        </div>
                    </div>

                    <div className="premium-card" style={{ padding: '1.25rem' }}>
                        <h3 style={{ fontSize: '1.1rem', marginBottom: '1rem' }}>Accesos Rápidos</h3>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                            <button
                                onClick={() => showToast({ type: 'info', title: 'Vinculación', message: 'Sigue las instrucciones en tu dispositivo móvil para vincularlo.' })}
                                className="btn-ghost"
                                style={{ justifyContent: 'flex-start', display: 'flex', alignItems: 'center', gap: '12px', width: '100%', padding: '10px', fontSize: '0.85rem' }}
                            >
                                <Smartphone size={16} /> Vincular dispositivo
                            </button>
                            <button
                                onClick={() => showToast({ type: 'warning', title: 'Cierre Mensual', message: 'El cierre mensual estará disponible en los últimos 3 días del mes.' })}
                                className="btn-ghost"
                                style={{ justifyContent: 'flex-start', display: 'flex', alignItems: 'center', gap: '12px', width: '100%', padding: '10px', fontSize: '0.85rem' }}
                            >
                                <TrendingUp size={16} /> Cierre mensual
                            </button>
                        </div>
                    </div>

                    {/* Premium Upsell Card */}
                    <div className="premium-card" style={{ padding: '1.25rem', background: 'linear-gradient(135deg, #1e1e1e 0%, #121212 100%)', border: '1px solid rgba(255, 255, 255, 0.05)', color: 'white' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '0.75rem' }}>
                            <div style={{ width: '28px', height: '28px', background: '#ffd700', borderRadius: '6px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'black', fontSize: '0.9rem' }}>
                                ⚡
                            </div>
                            <span style={{ fontWeight: 700, fontSize: '0.9rem' }}>Chakra Pro</span>
                        </div>
                        <p style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.6)', marginBottom: '1rem' }}>
                            Análisis avanzados de ventas con IA.
                        </p>
                        <button className="btn-premium" style={{ width: '100%', background: 'white', color: 'black', padding: '10px', fontSize: '0.85rem' }}>
                            Upgrade Now
                        </button>
                    </div>
                </div>
            </div>
        </motion.div>
    );
};

export default Dashboard;
