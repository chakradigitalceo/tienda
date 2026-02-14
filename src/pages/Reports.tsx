import { useState } from 'react';
import { useChakra } from '../context/ChakraContext.tsx';
import { motion, AnimatePresence } from 'framer-motion';
import {
    FileText,
    BarChart3,
    Wallet,
    Download,
    ChevronRight,
    Filter,
    X,
    Printer,
    ShieldCheck
} from 'lucide-react';

const Reports = () => {
    const { sales, settlements } = useChakra();
    const [selectedReport, setSelectedReport] = useState<string | null>(null);
    const [isDocumentOpen, setIsDocumentOpen] = useState(false);
    const [documentContent, setDocumentContent] = useState<any>(null);

    const openDocument = (type: string, data?: any) => {
        setSelectedReport(type);
        setDocumentContent(data);
        setIsDocumentOpen(true);
    };

    // Calculate dynamic stats for reports
    const totalSales = sales.reduce((sum, s) => sum + s.totalAmount, 0);
    const paidSales = sales.filter(s => s.status === 'paid').reduce((sum, s) => sum + s.totalAmount, 0);
    const pendingSales = sales.filter(s => s.status === 'pending').reduce((sum, s) => sum + s.totalAmount, 0);

    const farmerDebts = sales.reduce((acc, sale) => {
        if (sale.status === 'pending') {
            const existing = acc.find(a => a.id === sale.farmerId);
            if (existing) {
                existing.amount += sale.totalAmount;
                existing.count += 1;
            } else {
                acc.push({ id: sale.farmerId, name: sale.farmerName, amount: sale.totalAmount, count: 1 });
            }
        }
        return acc;
    }, [] as { id: string, name: string, amount: number, count: number }[]);

    const topProducts = sales.flatMap(s => s.items).reduce((acc, item) => {
        const existing = acc.find(a => a.name === item.name);
        if (existing) {
            existing.value += item.total;
            existing.qty += item.quantity;
        } else {
            acc.push({ name: item.name, value: item.total, qty: item.quantity });
        }
        return acc;
    }, [] as { name: string, value: number, qty: number }[]).sort((a, b) => b.value - a.value).slice(0, 5);

    return (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <div style={{ marginBottom: '2.5rem' }}>
                <h2 style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>Centro de Reportes</h2>
                <p style={{ color: 'var(--text-muted)' }}>Documentación operativa y financiera del ecosistema Chakra.</p>
            </div>

            <div className="grid-cols-4" style={{ marginBottom: '2.5rem' }}>
                <div className="premium-card">
                    <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: '8px' }}>Volumen Total</p>
                    <h3 style={{ fontSize: '1.5rem' }}>S/ {totalSales.toLocaleString()}</h3>
                </div>
                <div className="premium-card">
                    <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: '8px' }}>Liquidado</p>
                    <h3 style={{ fontSize: '1.5rem', color: 'var(--success)' }}>S/ {paidSales.toLocaleString()}</h3>
                </div>
                <div className="premium-card">
                    <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: '8px' }}>En Cobranza</p>
                    <h3 style={{ fontSize: '1.5rem', color: 'var(--warning)' }}>S/ {pendingSales.toLocaleString()}</h3>
                </div>
                <div className="premium-card">
                    <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: '8px' }}>Fecha de Corte</p>
                    <h3 style={{ fontSize: '1.5rem' }}>28 Feb 2026</h3>
                </div>
            </div>

            <div className="page-split-layout">
                {/* Left: Report Categories */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                    <div className="premium-card">
                        <h3 style={{ fontSize: '1.2rem', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '10px' }}>
                            <Filter size={18} /> Tipos de Documento
                        </h3>

                        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                            <button
                                onClick={() => openDocument('liquidacion_tienda')}
                                className="nav-item"
                                style={{ justifyContent: 'space-between', padding: '16px' }}
                            >
                                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                                    <div style={{ width: '40px', height: '40px', borderRadius: '10px', background: 'rgba(61, 139, 255, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--accent-blue)' }}>
                                        <Wallet size={20} />
                                    </div>
                                    <div style={{ textAlign: 'left' }}>
                                        <p style={{ fontWeight: 600 }}>Liquidación Tienda</p>
                                        <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Cortes de pago y reconciliación</p>
                                    </div>
                                </div>
                                <ChevronRight size={18} />
                            </button>

                            <button
                                onClick={() => openDocument('deuda_agricultores')}
                                className="nav-item"
                                style={{ justifyContent: 'space-between', padding: '16px' }}
                            >
                                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                                    <div style={{ width: '40px', height: '40px', borderRadius: '10px', background: 'rgba(250, 204, 21, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--warning)' }}>
                                        <FileText size={20} />
                                    </div>
                                    <div style={{ textAlign: 'left' }}>
                                        <p style={{ fontWeight: 600 }}>Deuda Agricultores</p>
                                        <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Monto pendiente por cobrar</p>
                                    </div>
                                </div>
                                <ChevronRight size={18} />
                            </button>

                            <button
                                onClick={() => openDocument('analitico_bi')}
                                className="nav-item"
                                style={{ justifyContent: 'space-between', padding: '16px' }}
                            >
                                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                                    <div style={{ width: '40px', height: '40px', borderRadius: '10px', background: 'rgba(168, 85, 247, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--accent-purple)' }}>
                                        <BarChart3 size={20} />
                                    </div>
                                    <div style={{ textAlign: 'left' }}>
                                        <p style={{ fontWeight: 600 }}>Reporte Analítico (BI)</p>
                                        <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Inteligencia de mercado y scoring</p>
                                    </div>
                                </div>
                                <ChevronRight size={18} />
                            </button>
                        </div>
                    </div>

                    {/* Historical Settlements */}
                    <div className="premium-card">
                        <h3 style={{ fontSize: '1.2rem', marginBottom: '1.5rem' }}>Historial de Cortes (Liquidaciones)</h3>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                            {settlements.map((set) => (
                                <div key={set.id} className="nav-item" style={{ padding: '16px', background: 'var(--bg-darkest)' }}>
                                    <div style={{ flex: 1 }}>
                                        <p style={{ fontWeight: 600 }}>{set.period}</p>
                                        <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{set.salesCount} ventas procesadas</p>
                                    </div>
                                    <div style={{ textAlign: 'right', marginRight: '1rem' }}>
                                        <p style={{ fontWeight: 700, color: 'var(--text-main)' }}>S/ {set.totalNet.toLocaleString()}</p>
                                        <span style={{ fontSize: '0.7rem', color: set.status === 'paid' ? 'var(--success)' : 'var(--warning)', fontWeight: 800, textTransform: 'uppercase' }}>{set.status}</span>
                                    </div>
                                    <button onClick={() => openDocument('liquidacion_tienda', set)} className="icon-btn">
                                        <Download size={18} />
                                    </button>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Right: Quick Stats & Insights */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                    <div className="premium-card" style={{ background: 'var(--bg-darkest)', border: '1px solid var(--accent-blue)' }}>
                        <h4 style={{ fontSize: '1rem', marginBottom: '1rem', color: 'var(--accent-blue)' }}>Insight de Scoring</h4>
                        <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', lineHeight: 1.5 }}>
                            El rubro de <strong>Fertilizantes</strong> representa el 64% de la deuda activa. La tasa de recuperación en el Valle es del 98.2%.
                        </p>
                    </div>

                    <div className="premium-card">
                        <h4 style={{ fontSize: '1rem', marginBottom: '1.5rem' }}>Top Insumos Financiados</h4>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                            {topProducts.map((p, i) => (
                                <div key={i} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                    <div style={{ flex: 1 }}>
                                        <p style={{ fontSize: '0.9rem', fontWeight: 500 }}>{p.name}</p>
                                        <div style={{ height: '4px', background: 'var(--bg-card-hover)', borderRadius: '2px', marginTop: '6px', width: '100%' }}>
                                            <div style={{ height: '100%', background: 'var(--accent-blue)', borderRadius: '2px', width: `${((p.value / (topProducts[0]?.value || 1)) * 100)}%` }}></div>
                                        </div>
                                    </div>
                                    <span style={{ marginLeft: '1rem', fontWeight: 600, fontSize: '0.9rem' }}>{p.qty}u</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            {/* Document Viewer Modal (PDF Mock) */}
            <AnimatePresence>
                {isDocumentOpen && (
                    <div className="search-modal-overlay" style={{ padding: '2rem', zIndex: 3000 }} onClick={() => setIsDocumentOpen(false)}>
                        <motion.div
                            initial={{ opacity: 0, y: 50 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.95 }}
                            className="premium-card"
                            onClick={e => e.stopPropagation()}
                            style={{
                                width: '100%',
                                maxWidth: '800px',
                                background: '#fff',
                                color: '#000',
                                padding: '4rem',
                                position: 'relative',
                                minHeight: '100vh',
                                borderRadius: '0',
                                overflowY: 'auto'
                            }}
                        >
                            <div style={{ position: 'absolute', top: '2rem', right: '2rem', display: 'flex', gap: '1rem' }} className="no-print">
                                <button onClick={() => window.print()} className="social-btn" style={{ background: '#f5f5f5', color: '#000', border: '1px solid #ddd' }}>
                                    <Printer size={18} /> Imprimir / PDF
                                </button>
                                <button onClick={() => setIsDocumentOpen(false)} className="icon-btn" style={{ background: '#f5f5f5', color: '#000', border: '1px solid #ddd' }}>
                                    <X size={20} />
                                </button>
                            </div>

                            {/* Document Header */}
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '4rem', paddingBottom: '2rem', borderBottom: '2px solid #000' }}>
                                <div>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '1rem' }}>
                                        <div style={{ width: '40px', height: '40px', background: '#000', borderRadius: '8px', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 900, fontSize: '1.2rem' }}>C</div>
                                        <h1 style={{ fontSize: '1.8rem', fontWeight: 800, margin: 0 }}>Chakra Report Center</h1>
                                    </div>
                                    <p style={{ color: '#666', fontSize: '0.9rem' }}>Sistema de Coordinación Financiera Agrícola</p>
                                </div>
                                <div style={{ textAlign: 'right' }}>
                                    <p style={{ fontWeight: 700, textTransform: 'uppercase', letterSpacing: '1px' }}>
                                        {selectedReport?.replace(/_/g, ' ')}
                                    </p>
                                    <p style={{ color: '#666', fontSize: '0.8rem' }}>Generado: {new Date().toLocaleDateString()}</p>
                                    <p style={{ color: '#666', fontSize: '0.8rem' }}>Ref: {documentContent?.id || 'REP-ACTIVE'}</p>
                                </div>
                            </div>

                            {/* Report Content Switcher */}
                            {selectedReport === 'liquidacion_tienda' && (
                                <div>
                                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '2rem', marginBottom: '4rem' }}>
                                        <div style={{ padding: '1.5rem', background: '#f9fafb', borderRadius: '12px' }}>
                                            <p style={{ fontSize: '0.8rem', color: '#666', marginBottom: '4px' }}>Monto Bruto</p>
                                            <p style={{ fontSize: '1.4rem', fontWeight: 700 }}>S/ {documentContent?.totalGross?.toLocaleString() || paidSales.toLocaleString()}</p>
                                        </div>
                                        <div style={{ padding: '1.5rem', background: '#f9fafb', borderRadius: '12px' }}>
                                            <p style={{ fontSize: '0.8rem', color: '#666', marginBottom: '4px' }}>Comisión Chakra (5%)</p>
                                            <p style={{ fontSize: '1.4rem', fontWeight: 700, color: '#dc2626' }}>- S/ {documentContent?.totalFee?.toLocaleString() || (paidSales * 0.05).toLocaleString()}</p>
                                        </div>
                                        <div style={{ padding: '1.5rem', background: '#000', borderRadius: '12px', color: '#fff' }}>
                                            <p style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.6)', marginBottom: '4px' }}>Neto a Pagar</p>
                                            <p style={{ fontSize: '1.4rem', fontWeight: 700 }}>S/ {documentContent?.totalNet?.toLocaleString() || (paidSales * 0.95).toLocaleString()}</p>
                                        </div>
                                    </div>

                                    <h3 style={{ borderBottom: '1px solid #eee', paddingBottom: '1rem', marginBottom: '1.5rem' }}>Detalle de Transacciones Liquidadas</h3>
                                    <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                                        <thead>
                                            <tr style={{ textAlign: 'left', borderBottom: '2px solid #eee' }}>
                                                <th style={{ padding: '12px 0' }}>FECHA</th>
                                                <th style={{ padding: '12px 0' }}>CLIENTE</th>
                                                <th style={{ padding: '12px 0' }}>ID VENTA</th>
                                                <th style={{ padding: '12px 0', textAlign: 'right' }}>MONTO BRUTO</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {sales.filter(s => s.status === 'paid').map(s => (
                                                <tr key={s.id} style={{ borderBottom: '1px solid #f3f4f6' }}>
                                                    <td style={{ padding: '12px 0' }}>{new Date(s.createdAt).toLocaleDateString()}</td>
                                                    <td style={{ padding: '12px 0', fontWeight: 600 }}>{s.farmerName}</td>
                                                    <td style={{ padding: '12px 0', color: '#666', fontSize: '0.85rem' }}>{s.id.slice(0, 8)}</td>
                                                    <td style={{ padding: '12px 0', textAlign: 'right' }}>S/ {s.totalAmount.toFixed(2)}</td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            )}

                            {selectedReport === 'deuda_agricultores' && (
                                <div>
                                    <h3 style={{ marginBottom: '2rem' }}>Cartera de Deuda en Cobranza</h3>
                                    <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                                        <thead>
                                            <tr style={{ textAlign: 'left', borderBottom: '2px solid #eee' }}>
                                                <th style={{ padding: '12px 0' }}>AGRICULTOR</th>
                                                <th style={{ padding: '12px 0' }}>DNI</th>
                                                <th style={{ padding: '12px 0' }}>PEDIDOS PEND.</th>
                                                <th style={{ padding: '12px 0', textAlign: 'right' }}>DEUDA TOTAL</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {farmerDebts.map(f => (
                                                <tr key={f.id} style={{ borderBottom: '1px solid #f3f4f6' }}>
                                                    <td style={{ padding: '12px 0', fontWeight: 600 }}>{f.name}</td>
                                                    <td style={{ padding: '12px 0', color: '#666' }}>{f.id}</td>
                                                    <td style={{ padding: '12px 0' }}>{f.count} unidad(es)</td>
                                                    <td style={{ padding: '12px 0', textAlign: 'right', fontWeight: 700 }}>S/ {f.amount.toFixed(2)}</td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            )}

                            {selectedReport === 'analitico_bi' && (
                                <div>
                                    <h3 style={{ marginBottom: '1.5rem' }}>Métricas de Scoring y Mercado</h3>
                                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '3rem', marginBottom: '4rem' }}>
                                        <div>
                                            <h4 style={{ color: '#666', marginBottom: '1rem' }}>Top Productos x Volumen</h4>
                                            {topProducts.map((p, i) => (
                                                <div key={i} style={{ marginBottom: '1rem' }}>
                                                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
                                                        <span style={{ fontWeight: 600 }}>{p.name}</span>
                                                        <span>S/ {p.value.toLocaleString()}</span>
                                                    </div>
                                                    <div style={{ height: '8px', background: '#f3f4f6', borderRadius: '4px' }}>
                                                        <div style={{ height: '100%', background: '#000', borderRadius: '4px', width: `${((p.value / (topProducts[0]?.value || 1)) * 100)}%` }}></div>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                        <div style={{ padding: '2rem', background: '#f9fafb', borderRadius: '16px' }}>
                                            <h4 style={{ marginBottom: '1rem' }}>Observaciones de Riesgo</h4>
                                            <ul style={{ paddingLeft: '1.2rem', color: '#444', lineHeight: 1.8 }}>
                                                <li>Alta concentración en micro-productores.</li>
                                                <li>Estacionalidad: Inicio de campaña Valle Norte.</li>
                                                <li>Perfil de Pago: 92% puntualidad.</li>
                                            </ul>
                                        </div>
                                    </div>
                                </div>
                            )}

                            {/* Footer */}
                            <div style={{ marginTop: 'auto', paddingTop: '4rem', borderTop: '1px solid #eee', display: 'flex', justifyContent: 'space-between', color: '#999', fontSize: '0.8rem' }}>
                                <p>Este documento es privado para uso interno del Ecosistema Chakra.</p>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                                    <ShieldCheck size={14} /> Certificado por Chakra Risk Motor
                                </div>
                            </div>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>

            <style>{`
                @media print {
                    .no-print { display: none !important; }
                    body { background: white !important; }
                    .main-content { padding: 0 !important; margin: 0 !important; }
                    .premium-card { border: none !important; box-shadow: none !important; }
                }
            `}</style>
        </motion.div>
    );
};

export default Reports;
