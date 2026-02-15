import { useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useChakra } from '../context/ChakraContext.tsx';
import { useToast } from '../context/ToastContext.tsx';

import { motion } from 'framer-motion';
import {
    ChevronLeft,
    CheckCircle2,
    Loader2,
    ShieldCheck,
    History as HistoryIcon,
    Download,
    Share2,
    Printer,
    FileText
} from 'lucide-react';
import QRCode from 'react-qr-code';
import confetti from 'canvas-confetti';

const OrderDetails = () => {
    const { id } = useParams();
    const { sales, updateSaleStatus, user } = useChakra();
    const navigate = useNavigate();
    const { showToast } = useToast();

    const sale = sales.find(s => s.id === id);

    useEffect(() => {
        if (sale?.status === 'paid') {
            // Already paid
        }
    }, [sale]);

    if (!sale) return (
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '60vh' }}>
            <h2 style={{ marginBottom: '1rem' }}>Venta no encontrada</h2>
            <button className="btn-premium" onClick={() => navigate('/')}>Volver al Inicio</button>
        </div>
    );

    const handleSimulatePayment = () => {
        updateSaleStatus(sale.id, 'paid');
        showToast({
            type: 'success',
            title: 'Pago Verificado',
            message: `El pago de ${sale.farmerName} por $${sale.totalAmount.toFixed(2)} ha sido procesado.`
        });
        confetti({
            particleCount: 150,
            spread: 70,
            origin: { y: 0.6 },
            colors: ['#ffffff', '#3d8bff', '#22c55e']
        });
    };

    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
        >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '2.5rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    <button
                        onClick={() => navigate('/')}
                        style={{
                            width: '44px',
                            height: '44px',
                            borderRadius: '12px',
                            background: 'var(--bg-card)',
                            border: '1px solid var(--border-subtle)',
                            color: 'var(--text-main)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center'
                        }}
                    >
                        <ChevronLeft size={20} />
                    </button>
                    <div>
                        <h2 style={{ fontSize: '1.8rem' }}>Detalle de Pedido</h2>
                        <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>ID: #{sale.id.slice(0, 12)}</p>
                    </div>
                </div>
                <div style={{ display: 'flex', gap: '12px' }}>
                    <button className="btn-ghost" style={{ padding: '12px', borderRadius: '12px' }} title="Compartir"><Share2 size={18} /></button>
                    <button className="btn-ghost" style={{ padding: '12px', borderRadius: '12px' }} title="Centro de Reportes" onClick={() => navigate('/reports')}><FileText size={18} /></button>
                    <button className="btn-ghost" style={{ padding: '12px', borderRadius: '12px' }} title="Imprimir" onClick={() => window.print()}><Printer size={18} /></button>
                </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '2.5rem', alignItems: 'start' }}>
                {/* Left Column: QR & Status */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                    <div className="premium-card" style={{ textAlign: 'center', padding: '2.5rem' }}>
                        <div style={{
                            display: 'inline-block',
                            padding: '1.5rem',
                            background: 'white',
                            borderRadius: '24px',
                            marginBottom: '2rem',
                            boxShadow: '0 20px 40px rgba(0,0,0,0.4)',
                            border: sale.status === 'paid' ? '8px solid var(--success)' : 'none',
                            transition: 'var(--transition)'
                        }}>
                            {sale.status === 'pending' ? (
                                <QRCode
                                    value={`chakra://store/${user?.id}/order/${sale.id}`}
                                    size={200}
                                    fgColor="#000000"
                                    level="H"
                                />
                            ) : (
                                <div style={{ width: 200, height: 200, display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--success)' }}>
                                    <CheckCircle2 size={140} strokeWidth={1.5} />
                                </div>
                            )}
                        </div>

                        <div style={{ marginBottom: '2rem' }}>
                            <h3 style={{ fontSize: '1.4rem', marginBottom: '0.5rem' }}>
                                {sale.status === 'pending' ? 'Esperando Pago' : 'Pago Completado'}
                            </h3>
                            <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem' }}>
                                {sale.status === 'pending'
                                    ? 'Muestra este código al agricultor para procesar el pago.'
                                    : 'La transacción ha sido verificada y los fondos están en camino.'}
                            </p>
                        </div>

                        {sale.status === 'pending' && (
                            <div style={{ background: 'rgba(250, 204, 21, 0.05)', borderRadius: '16px', padding: '1.2rem', border: '1px solid rgba(250, 204, 21, 0.1)', display: 'flex', flexDirection: 'column', gap: '12px', alignItems: 'center' }}>
                                <Loader2 className="animate-spin" size={20} style={{ color: 'var(--warning)' }} />
                                <p style={{ fontSize: '0.85rem', color: 'var(--warning)', fontWeight: 500 }}>Sincronizando con la red Chakra...</p>
                            </div>
                        )}

                        {sale.status === 'pending' && (
                            <button
                                onClick={handleSimulatePayment}
                                style={{
                                    marginTop: '1.5rem',
                                    width: '100%',
                                    background: 'transparent',
                                    border: '1px dashed var(--border-subtle)',
                                    color: 'var(--text-dim)',
                                    padding: '12px',
                                    borderRadius: '12px',
                                    fontSize: '0.8rem',
                                    cursor: 'pointer'
                                }}
                            >
                                Simular confirmación de pago
                            </button>
                        )}
                    </div>

                    <div className="premium-card" style={{ background: 'rgba(34, 197, 94, 0.05)', border: '1px solid rgba(34, 197, 94, 0.1)' }}>
                        <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
                            <div style={{ width: '40px', height: '40px', borderRadius: '10px', background: 'rgba(34, 197, 94, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--success)' }}>
                                <ShieldCheck size={24} />
                            </div>
                            <div>
                                <h4 style={{ fontSize: '1rem', fontWeight: 600 }}>Transacción Protegida</h4>
                                <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Auditado por Chakra Security</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Right Column: Order Details */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                    <div className="premium-card">
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '2.5rem' }}>
                            <div style={{ display: 'flex', gap: '20px', alignItems: 'center' }}>
                                <div style={{ width: '64px', height: '64px', borderRadius: '16px', background: 'var(--bg-darkest)', border: '1px solid var(--border-subtle)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.5rem' }}>
                                    {sale.farmerName.charAt(0)}
                                </div>
                                <div>
                                    <h3 style={{ fontSize: '1.6rem', marginBottom: '4px' }}>{sale.farmerName}</h3>
                                    <p style={{ color: 'var(--text-dim)', fontSize: '0.9rem' }}>ID Agricultor: {sale.farmerId}</p>
                                </div>
                            </div>
                            <div style={{ textAlign: 'right' }}>
                                <p style={{ color: 'var(--text-dim)', fontSize: '0.85rem', marginBottom: '4px' }}>Fecha de Emisión</p>
                                <p style={{ fontWeight: 600 }}>{new Date(sale.createdAt).toLocaleString('es-ES', { dateStyle: 'long', timeStyle: 'short' })}</p>
                            </div>
                        </div>

                        <div style={{ marginBottom: '2.5rem' }}>
                            <h4 style={{ fontSize: '1rem', color: 'var(--text-dim)', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
                                <HistoryIcon size={16} /> Detalle de Insumos
                            </h4>

                            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                                {sale.items.map((item, i) => (
                                    <div key={i} style={{ display: 'flex', justifyContent: 'space-between', padding: '16px', background: 'var(--bg-darkest)', borderRadius: '12px', border: '1px solid var(--border-subtle)' }}>
                                        <div style={{ display: 'flex', gap: '16px' }}>
                                            <span style={{ color: 'var(--accent-blue)', fontWeight: 700 }}>{item.quantity}x</span>
                                            <span style={{ fontWeight: 500 }}>{item.name}</span>
                                        </div>
                                        <div style={{ display: 'flex', gap: '20px', alignItems: 'center' }}>
                                            <span style={{ fontSize: '0.85rem', color: 'var(--text-dim)' }}>${item.price.toFixed(2)} c/u</span>
                                            <span style={{ fontWeight: 600 }}>${item.total.toFixed(2)}</span>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div style={{ padding: '2rem', background: 'var(--bg-darkest)', borderRadius: '20px', border: '1px solid var(--border-subtle)' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem', color: 'var(--text-dim)' }}>
                                <span>Subtotal</span>
                                <span>${sale.totalAmount.toFixed(2)}</span>
                            </div>
                            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '2rem', color: 'var(--text-dim)' }}>
                                <span>Impuestos</span>
                                <span>$0.00</span>
                            </div>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', paddingTop: '1.5rem', borderTop: '1px dashed var(--border-subtle)' }}>
                                <h3 style={{ fontSize: '1.5rem' }}>Total Recibido</h3>
                                <h2 style={{ fontSize: '2.5rem', fontWeight: 800, color: 'var(--text-main)' }}>${sale.totalAmount.toFixed(2)}</h2>
                            </div>
                        </div>
                    </div>

                    <div style={{ display: 'flex', gap: '1rem' }}>
                        <button className="btn-ghost" style={{ flex: 1, padding: '1rem', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px' }}>
                            <Download size={18} /> Descargar Recibo
                        </button>
                        <button
                            onClick={() => navigate('/')}
                            className="btn-premium"
                            style={{ flex: 1, padding: '1rem' }}
                        >
                            Volver al Inicio
                        </button>
                    </div>
                </div>
            </div>
        </motion.div>
    );
};

export default OrderDetails;
