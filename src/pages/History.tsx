import { useChakra } from '../context/ChakraContext.tsx';
import { motion } from 'framer-motion';
import { Calendar, Search, Filter, ChevronRight, MoreVertical, Download } from 'lucide-react';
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
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '2.5rem', flexWrap: 'wrap', gap: '1.5rem' }}>
                <div>
                    <h2 style={{ fontSize: '2rem', marginBottom: '0.4rem' }}>Historial</h2>
                    <p style={{ color: 'var(--text-muted)' }}>Gestiona y revisa todas tus transacciones.</p>
                </div>
                <div style={{ display: 'flex', gap: '12px' }}>
                    <button className="btn-ghost" style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                        <Download size={18} /> Exportar
                    </button>
                    <button className="btn-premium">
                        Filtrar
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

            <div className="premium-card" style={{ padding: '0', overflow: 'hidden' }}>
                <div className="table-container">
                    <table className="premium-table">
                        <thead>
                            <tr>
                                <th>AGRICULTOR</th>
                                <th>FECHA</th>
                                <th>ID</th>
                                <th>ITEMS</th>
                                <th>TOTAL</th>
                                <th>ESTADO</th>
                                <th></th>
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
                                        <tr
                                            key={sale.id}
                                            onClick={() => navigate(`/order/${sale.id}`)}
                                            style={{ cursor: 'pointer' }}
                                        >
                                            <td>
                                                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                                                    <div style={{ minWidth: '36px', height: '36px', borderRadius: '50%', background: 'var(--accent-blue)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.9rem', color: 'white' }}>
                                                        {sale.farmerName.charAt(0)}
                                                    </div>
                                                    <span style={{ fontWeight: 600, fontSize: '0.95rem' }}>{sale.farmerName}</span>
                                                </div>
                                            </td>
                                            <td style={{ color: 'var(--text-muted)' }}>
                                                {new Date(sale.createdAt).toLocaleDateString()}
                                            </td>
                                            <td style={{ fontFamily: 'monospace', color: 'var(--text-dim)' }}>
                                                #{sale.id.slice(0, 8)}
                                            </td>
                                            <td style={{ color: 'var(--text-muted)' }}>
                                                {sale.items.length} prod.
                                            </td>
                                            <td style={{ fontWeight: 700 }}>
                                                ${sale.totalAmount.toLocaleString()}
                                            </td>
                                            <td>
                                                <span style={{
                                                    fontSize: '0.75rem',
                                                    padding: '6px 12px',
                                                    borderRadius: '100px',
                                                    background: status.bg,
                                                    color: status.color,
                                                    fontWeight: 700,
                                                    border: `1px solid ${status.color}22`
                                                }}>
                                                    {status.label}
                                                </span>
                                            </td>
                                            <td style={{ textAlign: 'right' }}>
                                                <div style={{ display: 'flex', alignItems: 'center', gap: '12px', justifyContent: 'flex-end' }}>
                                                    <MoreVertical size={18} color="var(--text-dim)" />
                                                    <ChevronRight size={18} color="var(--text-dim)" />
                                                </div>
                                            </td>
                                        </tr>
                                    );
                                })
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </motion.div >
    );
};

export default History;
