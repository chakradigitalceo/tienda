import { useChakra } from '../context/ChakraContext.tsx';
import { motion } from 'framer-motion';
import { Calendar, Search, Filter, CheckCircle, Clock, XCircle, ChevronRight, MoreVertical, Download } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const History = () => {
    const { sales } = useChakra();
    const navigate = useNavigate();

    const getStatusStyles = (status: string) => {
        switch (status) {
            case 'paid': return { bg: 'rgba(34, 197, 94, 0.1)', color: 'var(--success)', label: 'Pagado' };
            case 'pending': return { bg: 'rgba(250, 204, 21, 0.1)', color: 'var(--warning)', label: 'Pendiente' };
            case 'canceled': return { bg: 'rgba(239, 68, 68, 0.1)', color: 'var(--error)', label: 'Cancelado' };
            default: return { bg: 'rgba(255, 255, 255, 0.05)', color: 'var(--text-muted)', label: status };
        }
    };

    return (
        <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
        >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '2.5rem' }}>
                <div>
                    <h2 style={{ fontSize: '2rem', marginBottom: '0.4rem' }}>Historial de Operaciones</h2>
                    <p style={{ color: 'var(--text-muted)' }}>Gestiona y revisa todas tus transacciones pasadas.</p>
                </div>
                <div style={{ display: 'flex', gap: '12px' }}>
                    <button className="btn-ghost" style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                        <Download size={18} /> Exportar CSV
                    </button>
                    <button className="btn-premium">
                        Nueva Consulta
                    </button>
                </div>
            </div>

            <div className="premium-card" style={{ padding: '1.5rem', display: 'flex', gap: '1.5rem', marginBottom: '2rem', alignItems: 'center' }}>
                <div style={{ flex: 1, position: 'relative' }}>
                    <Search size={18} style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-dim)' }} />
                    <input
                        placeholder="Buscar por agricultor, ID o producto..."
                        style={{
                            width: '100%',
                            background: 'var(--bg-input)',
                            border: '1px solid var(--border-subtle)',
                            padding: '12px 12px 12px 48px',
                            borderRadius: '12px',
                            color: 'var(--text-main)',
                            outline: 'none'
                        }}
                    />
                </div>
                <div style={{ display: 'flex', gap: '8px' }}>
                    <button className="btn-ghost" style={{ padding: '12px', borderRadius: '12px', display: 'flex', gap: '8px' }}><Filter size={18} /> Filtros</button>
                    <button className="btn-ghost" style={{ padding: '12px', borderRadius: '12px' }}><Calendar size={18} /></button>
                </div>
            </div>

            <div className="premium-card" style={{ padding: '0' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                    <thead>
                        <tr style={{ textAlign: 'left', color: 'var(--text-dim)', fontSize: '0.8rem', borderBottom: '1px solid var(--border-subtle)' }}>
                            <th style={{ padding: '20px 24px', fontWeight: 500 }}>AGRICULTOR</th>
                            <th style={{ padding: '20px 24px', fontWeight: 500 }}>FECHA</th>
                            <th style={{ padding: '20px 24px', fontWeight: 500 }}>ID OPERACIÓN</th>
                            <th style={{ padding: '20px 24px', fontWeight: 500 }}>ITEMS</th>
                            <th style={{ padding: '20px 24px', fontWeight: 500 }}>TOTAL</th>
                            <th style={{ padding: '20px 24px', fontWeight: 500 }}>ESTADO</th>
                            <th style={{ padding: '20px 24px', fontWeight: 500 }}></th>
                        </tr>
                    </thead>
                    <tbody>
                        {sales.length === 0 ? (
                            <tr>
                                <td colSpan={7} style={{ padding: '4rem', textAlign: 'center', color: 'var(--text-dim)' }}>
                                    No se encontraron registros.
                                </td>
                            </tr>
                        ) : (
                            sales.map((sale) => {
                                const status = getStatusStyles(sale.status);
                                return (
                                    <motion.tr
                                        key={sale.id}
                                        whileHover={{ background: 'var(--bg-card-hover)' }}
                                        onClick={() => navigate(`/order/${sale.id}`)}
                                        style={{ borderBottom: '1px solid var(--border-subtle)', cursor: 'pointer', transition: 'var(--transition)' }}
                                    >
                                        <td style={{ padding: '20px 24px' }}>
                                            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                                                <div style={{ width: '36px', height: '36px', borderRadius: '50%', background: 'var(--accent-blue)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.9rem', color: 'white' }}>
                                                    {sale.farmerName.charAt(0)}
                                                </div>
                                                <span style={{ fontWeight: 600, fontSize: '0.95rem' }}>{sale.farmerName}</span>
                                            </div>
                                        </td>
                                        <td style={{ padding: '20px 24px', fontSize: '0.9rem', color: 'var(--text-muted)' }}>
                                            {new Date(sale.createdAt).toLocaleDateString('es-ES', { day: '2-digit', month: 'short', year: 'numeric' })}
                                        </td>
                                        <td style={{ padding: '20px 24px', fontSize: '0.85rem', fontFamily: 'monospace', color: 'var(--text-dim)' }}>
                                            #{sale.id.slice(0, 8)}
                                        </td>
                                        <td style={{ padding: '20px 24px', fontSize: '0.9rem', color: 'var(--text-muted)' }}>
                                            {sale.items.length} productos
                                        </td>
                                        <td style={{ padding: '20px 24px', fontWeight: 700, fontSize: '1rem' }}>
                                            ${sale.totalAmount.toLocaleString()}
                                        </td>
                                        <td style={{ padding: '20px 24px' }}>
                                            <span style={{
                                                fontSize: '0.75rem',
                                                padding: '6px 12px',
                                                borderRadius: '100px',
                                                background: status.bg,
                                                color: status.color,
                                                fontWeight: 600,
                                                border: `1px solid ${status.color}22`
                                            }}>
                                                {status.label}
                                            </span>
                                        </td>
                                        <td style={{ padding: '20px 24px', textAlign: 'right' }}>
                                            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', justifyContent: 'flex-end' }}>
                                                <button style={{ color: 'var(--text-dim)' }}><MoreVertical size={18} /></button>
                                                <ChevronRight size={18} color="var(--text-dim)" />
                                            </div>
                                        </td>
                                    </motion.tr>
                                );
                            })
                        )}
                    </tbody>
                </table>
            </div>
        </motion.div>
    );
};

export default History;
