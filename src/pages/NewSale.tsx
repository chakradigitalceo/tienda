import React, { useState } from 'react';
import { useChakra, type SaleItem } from '../context/ChakraContext.tsx';
import { useToast } from '../context/ToastContext.tsx';
import { processImageOCR } from '../services/ocrService.ts';

import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
    Plus,
    Trash2,
    Camera,
    User,
    FileText,
    Loader2,
    Sparkles,
    ShoppingBag,
    ChevronLeft,
    Tag,
    Info,
    Search,
    X,
    FileImage,
    Clipboard,
    Upload
} from 'lucide-react';
import { useRef, useEffect } from 'react';

const NewSale = () => {
    const { addSale, inventory } = useChakra();
    const navigate = useNavigate();
    const { showToast } = useToast();

    const [loading, setLoading] = useState(false);
    const [tab, setTab] = useState<'manual' | 'ia'>('manual');
    const [selectedImage, setSelectedImage] = useState<string | null>(null);
    const [dragActive, setDragActive] = useState(false);
    const fileInputRef = useRef<HTMLInputElement>(null);
    const cameraInputRef = useRef<HTMLInputElement>(null);

    const [farmerName, setFarmerName] = useState('');
    const [farmerId, setFarmerId] = useState('');
    const [items, setItems] = useState<SaleItem[]>([
        { id: '1', name: '', quantity: 1, price: 0, total: 0 }
    ]);
    const [ocrMetadata, setOcrMetadata] = useState<any>(null);

    // Search Modal States
    const [isSearchOpen, setIsSearchOpen] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');
    const [activeIdx, setActiveIdx] = useState<number | null>(null);

    const resetForm = () => {
        setFarmerName('');
        setFarmerId('');
        setItems([{ id: '1', name: '', quantity: 1, price: 0, total: 0 }]);
        setOcrMetadata(null);
        setSelectedImage(null);
    };

    const handleTabChange = (newTab: 'manual' | 'ia') => {
        if (newTab !== tab) {
            resetForm();
            setTab(newTab);
        }
    };

    const addItem = () => {
        const id = Date.now().toString();
        setItems([...items, { id, name: '', quantity: 1, price: 0, total: 0 }]);
        // Open search for new item immediately
        setActiveIdx(items.length);
        setIsSearchOpen(true);
        setSearchQuery('');
    };

    const removeItem = (id: string) => {
        if (items.length > 1) {
            setItems(items.filter(item => item.id !== id));
        }
    };

    const updateItem = (id: string, updates: Partial<SaleItem>) => {
        setItems(items.map(item => {
            if (item.id === id) {
                const updated = { ...item, ...updates };
                updated.total = updated.quantity * (updated.price || 0);
                return updated;
            }
            return item;
        }));
    };

    const handleProductSelect = (idx: number, product: { name: string; lastPrice: number }) => {
        const item = items[idx];
        updateItem(item.id, { name: product.name, price: product.lastPrice });
        setIsSearchOpen(false);
        setSearchQuery('');
    };

    const openSearchForItem = (idx: number) => {
        setActiveIdx(idx);
        setSearchQuery(items[idx].name);
        setIsSearchOpen(true);
    };

    const totalAmount = items.reduce((sum, item) => sum + item.total, 0);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!farmerName || !farmerId || items.some(i => !i.name || i.price <= 0)) {
            showToast({
                type: 'error',
                title: 'Campos incompletos',
                message: 'Por favor completa todos los campos correctamente'
            });
            return;
        }
        const sale = addSale({
            farmerName,
            farmerId,
            items,
            totalAmount,
            status: 'pending',
            metadata: {
                source: tab === 'manual' ? 'manual_entry' : 'ia_scan',
                audit: {
                    ip: '192.168.1.1', // Mock
                    confirmedAt: new Date().toISOString(),
                    ocr: ocrMetadata
                }
            }
        });
        navigate(`/order/${sale.id}`);
    };

    const uploadToServer = async (file: File) => {
        // Mock function for future server implementation
        console.log('Finalizing publication to Chakra Core...', file.name);
        return new Promise(resolve => setTimeout(resolve, 1500));
    };

    const handleFile = async (file: File) => {
        if (!file.type.startsWith('image/')) {
            showToast({
                type: 'warning',
                title: 'Formato inválido',
                message: 'Por favor sube un archivo de imagen válido'
            });
            return;
        }

        // Generate local preview
        const reader = new FileReader();
        reader.onload = (e) => setSelectedImage(e.target?.result as string);
        reader.readAsDataURL(file);

        setLoading(true);
        try {
            await uploadToServer(file);
            const extracted = await processImageOCR(file);

            console.log({ extracted });


            if (extracted.farmerName) setFarmerName(extracted.farmerName);
            if (extracted.farmerId) setFarmerId(extracted.farmerId);

            if (extracted.items.length > 0) {
                setItems(extracted.items.map((item: any) => ({
                    ...item,
                    id: Math.random().toString(36).substr(2, 9)
                })));
            }

            showToast({
                type: 'success',
                title: 'Escaneo Exitoso',
                message: extracted.items.length > 0
                    ? `Se han identificado ${extracted.items.length} productos.`
                    : 'Se ha procesado la imagen, pero no se encontraron productos claros.'
            });

            // Save metadata for the final sale object
            setOcrMetadata(extracted.metadata);

            setTab('manual');
        } catch (error) {
            showToast({
                type: 'error',
                title: 'Error de OCR',
                message: 'No pudimos procesar la imagen. Intenta con una foto más clara.'
            });
        } finally {
            setLoading(false);
            setSelectedImage(null);
        }
    };

    const handleDrag = (e: React.DragEvent) => {
        e.preventDefault();
        e.stopPropagation();
        if (e.type === "dragenter" || e.type === "dragover") {
            setDragActive(true);
        } else if (e.type === "dragleave") {
            setDragActive(false);
        }
    };

    const handleDrop = (e: React.DragEvent) => {
        e.preventDefault();
        e.stopPropagation();
        setDragActive(false);
        if (e.dataTransfer.files && e.dataTransfer.files[0]) {
            handleFile(e.dataTransfer.files[0]);
        }
    };

    // Clipboard Paste Listener
    useEffect(() => {
        const handlePaste = (e: ClipboardEvent) => {
            if (tab !== 'ia') return;
            const items = e.clipboardData?.items;
            if (items) {
                for (let i = 0; i < items.length; i++) {
                    if (items[i].type.indexOf("image") !== -1) {
                        const file = items[i].getAsFile();
                        if (file) handleFile(file);
                    }
                }
            }
        };

        window.addEventListener('paste', handlePaste);
        return () => window.removeEventListener('paste', handlePaste);
    }, [tab]);

    const handlePasteButtonClick = async () => {
        try {
            // Intentar leer el portapapeles (esto pedirá permiso al usuario la primera vez)
            const permission = await navigator.permissions.query({
                name: 'clipboard-read' as unknown as PermissionName
            });

            if (permission.state === "denied") {
                throw new Error("Permiso denegado");
            }

            const items = await navigator.clipboard.read();
            for (const item of items) {
                for (const type of item.types) {
                    if (type.startsWith('image/')) {
                        const blob = await item.getType(type);
                        const file = new File([blob], "pasted-image.png", { type });
                        handleFile(file);
                        return;
                    }
                }
            }
        } catch (err) {
            showToast({
                type: 'info',
                title: 'Atajo disponible',
                message: 'Usa Ctrl+V para pegar la imagen directamente.',
                action: {
                    label: 'Entendido',
                    onClick: () => { }
                }
            });
        }
    };

    return (
        <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
        >
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '2.5rem' }}>
                <button
                    onClick={() => navigate(-1)}
                    className="icon-btn"
                    style={{ width: '44px', height: '44px' }}
                >
                    <ChevronLeft size={20} />
                </button>
                <div>
                    <h2 style={{ fontSize: '2rem' }}>Nueva Venta</h2>
                    <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Registra productos para generar un código de pago.</p>
                </div>
            </div>

            <div className="page-split-layout">
                <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                    {/* Mode Toggle */}
                    <div style={{
                        display: 'flex',
                        background: 'var(--bg-card)',
                        borderRadius: '16px',
                        padding: '6px',
                        border: '1px solid var(--border-subtle)',
                        width: 'fit-content'
                    }}>
                        <button
                            onClick={() => handleTabChange('manual')}
                            style={{
                                padding: '10px 24px',
                                borderRadius: '12px',
                                background: tab === 'manual' ? 'var(--primary-bg)' : 'transparent',
                                color: tab === 'manual' ? 'var(--primary-text)' : 'var(--text-muted)',
                                fontWeight: 600,
                                fontSize: '0.9rem'
                            }}
                        >
                            Registro Manual
                        </button>
                        <button
                            onClick={() => handleTabChange('ia')}
                            style={{
                                padding: '10px 24px',
                                borderRadius: '12px',
                                background: tab === 'ia' ? 'var(--primary-bg)' : 'transparent',
                                color: tab === 'ia' ? 'var(--primary-text)' : 'var(--text-muted)',
                                fontWeight: 600,
                                fontSize: '0.9rem',
                                display: 'flex',
                                alignItems: 'center',
                                gap: '8px'
                            }}
                        >
                            <Sparkles size={16} /> IA Chakra Scan
                        </button>
                    </div>

                    {tab === 'manual' ? (
                        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                            {/* Buyer Info */}
                            <div className="premium-card">
                                <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '2rem' }}>
                                    <div style={{ width: '36px', height: '36px', borderRadius: '10px', background: 'var(--bg-icon)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text-main)' }}>
                                        <User size={18} />
                                    </div>
                                    <h3 style={{ fontSize: '1.2rem', fontWeight: 600 }}>Información del Agricultor</h3>
                                </div>

                                <div className="grid-cols-2">
                                    <div>
                                        <label style={{ display: 'block', fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '8px' }}>Nombre Completo</label>
                                        <input
                                            placeholder="ej. Juan Pérez"
                                            value={farmerName}
                                            onChange={e => setFarmerName(e.target.value)}
                                            style={{ width: '100%', background: 'var(--bg-input)', border: '1px solid var(--border-subtle)', padding: '12px', borderRadius: '12px', color: 'var(--text-main)', outline: 'none' }}
                                        />
                                    </div>
                                    <div>
                                        <label style={{ display: 'block', fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '8px' }}>DNI / RUC</label>
                                        <input
                                            placeholder="Numero de identificación"
                                            value={farmerId}
                                            onChange={e => setFarmerId(e.target.value)}
                                            style={{ width: '100%', background: 'var(--bg-input)', border: '1px solid var(--border-subtle)', padding: '12px', borderRadius: '12px', color: 'var(--text-main)', outline: 'none' }}
                                        />
                                    </div>
                                </div>
                            </div>

                            {/* Products Table */}
                            <div className="premium-card">
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                                        <div style={{ width: '36px', height: '36px', borderRadius: '10px', background: 'var(--bg-icon)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--accent-blue)' }}>
                                            <ShoppingBag size={18} />
                                        </div>
                                        <h3 style={{ fontSize: '1.2rem', fontWeight: 600 }}>Detalle de Productos</h3>
                                    </div>
                                    <button
                                        type="button"
                                        onClick={addItem}
                                        className="btn-ghost"
                                        style={{ color: 'var(--accent-blue)', display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.9rem', fontWeight: 600, padding: '8px 12px', borderRadius: '10px' }}
                                    >
                                        <Plus size={18} /> Agregar Fila
                                    </button>
                                </div>

                                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                                    {items.map((item, idx) => (
                                        <div key={item.id} style={{ display: 'grid', gridTemplateColumns: '2fr 80px 120px 40px', gap: '12px', alignItems: 'center' }}>
                                            <div style={{ position: 'relative' }}>
                                                <input
                                                    placeholder="Seleccionar producto..."
                                                    value={item.name}
                                                    readOnly
                                                    onClick={() => openSearchForItem(idx)}
                                                    style={{ width: '100%', background: 'var(--bg-input)', border: '1px solid var(--border-subtle)', padding: '12px', borderRadius: '12px', color: 'var(--text-main)', outline: 'none', cursor: 'pointer' }}
                                                />
                                            </div>
                                            <input
                                                type="number"
                                                placeholder="Cant"
                                                value={item.quantity}
                                                onChange={e => updateItem(item.id, { quantity: Number(e.target.value) })}
                                                style={{ width: '100%', background: 'var(--bg-input)', border: '1px solid var(--border-subtle)', padding: '12px', borderRadius: '12px', color: 'var(--text-main)', outline: 'none', textAlign: 'center' }}
                                            />
                                            <div style={{ position: 'relative' }}>
                                                <span style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-dim)' }}>$</span>
                                                <input
                                                    min={0}
                                                    type="number"
                                                    placeholder="Precio"
                                                    value={item.price || ''}
                                                    onChange={e => updateItem(item.id, { price: Number(e.target.value) })}
                                                    style={{ width: '100%', background: 'var(--bg-input)', border: '1px solid var(--border-subtle)', padding: '12px 12px 12px 24px', borderRadius: '12px', color: 'var(--text-main)', outline: 'none' }}
                                                />
                                            </div>
                                            <button
                                                type="button"
                                                onClick={() => removeItem(item.id)}
                                                className="icon-btn"
                                                style={{ width: '40px', height: '40px', color: 'var(--error)', border: 'none' }}
                                                disabled={items.length <= 1}
                                            >
                                                <Trash2 size={20} />
                                            </button>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </form>
                    ) : (
                        /* IA Section */
                        <div
                            className={`premium-card ${dragActive ? 'drag-active' : ''}`}
                            style={{
                                textAlign: 'center',
                                padding: '4rem 2rem',
                                border: dragActive ? '2px dashed var(--accent-blue)' : '1px solid var(--border-subtle)',
                                background: dragActive ? 'rgba(61, 139, 255, 0.05)' : 'var(--bg-card)',
                                transition: 'all 0.3s ease'
                            }}
                            onDragEnter={handleDrag}
                            onDragLeave={handleDrag}
                            onDragOver={handleDrag}
                            onDrop={handleDrop}
                        >
                            <input
                                type="file"
                                ref={fileInputRef}
                                style={{ display: 'none' }}
                                accept="image/*"
                                onChange={(e) => e.target.files && handleFile(e.target.files[0])}
                            />
                            <input
                                type="file"
                                ref={cameraInputRef}
                                style={{ display: 'none' }}
                                accept="image/*"
                                capture="environment"
                                onChange={(e) => e.target.files && handleFile(e.target.files[0])}
                            />
                            {loading ? (
                                <div className="animate-in" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                                    {selectedImage && (
                                        <div style={{ width: '160px', height: '160px', margin: '0 auto 2rem', borderRadius: '24px', overflow: 'hidden', border: '2px solid var(--accent-blue)', position: 'relative', boxShadow: '0 0 30px rgba(61, 139, 255, 0.2)' }}>
                                            <img src={selectedImage} alt="Preview" style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: 0.4 }} />
                                            <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                                <Loader2 className="animate-spin" size={32} style={{ color: 'var(--accent-blue)' }} />
                                            </div>
                                        </div>
                                    )}
                                    {!selectedImage && <Loader2 className="animate-spin" size={48} style={{ color: 'var(--accent-blue)', marginBottom: '2rem' }} />}

                                    <h3 style={{ fontSize: '1.8rem', marginBottom: '1rem', background: 'linear-gradient(90deg, var(--text-main), var(--accent-blue))', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                                        Extrayendo información...
                                    </h3>
                                    <p style={{ color: 'var(--text-muted)', maxWidth: '400px' }}>
                                        Nuestra IA está analizando cada detalle de tu comprobante para automatizar tu registro.
                                    </p>
                                </div>
                            ) : (
                                <div className="animate-in">
                                    <div style={{ width: '80px', height: '80px', borderRadius: '24px', background: 'rgba(61, 139, 255, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--accent-blue)', margin: '0 auto 1.5rem' }}>
                                        <Upload size={40} />
                                    </div>
                                    <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>Escanear Comprobante</h3>
                                    <p style={{ color: 'var(--text-muted)', marginBottom: '2rem', maxWidth: '400px', margin: '0 auto 2rem' }}>
                                        Arrastra tu boleta o selecciona un archivo para que la IA de Chakra complete los datos.
                                    </p>
                                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', width: '100%', maxWidth: '400px', margin: '0 auto' }}>
                                        <button onClick={() => fileInputRef.current?.click()} className="btn-premium" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', padding: '12px' }}>
                                            <FileImage size={18} /> Subir Archivo
                                        </button>
                                        <button onClick={() => cameraInputRef.current?.click()} className="btn-ghost" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', padding: '12px' }}>
                                            <Camera size={18} /> Usar Cámara
                                        </button>
                                        <button onClick={handlePasteButtonClick} className="btn-ghost" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', padding: '12px', gridColumn: 'span 2', background: 'rgba(255,255,255,0.03)' }}>
                                            <Clipboard size={18} /> Pegar desde Portapapeles (Ctrl+V)
                                        </button>
                                    </div>
                                </div>
                            )}
                        </div>
                    )}
                </div>

                {/* Sidebar Summary */}
                <div style={{ position: 'sticky', top: '2rem', height: 'fit-content' }}>
                    <div className="premium-card" style={{ background: 'var(--bg-darkest)', border: '1px solid var(--border-subtle)' }}>
                        <h3 style={{ fontSize: '1.2rem', marginBottom: '2rem', display: 'flex', alignItems: 'center', gap: '10px' }}>
                            <FileText size={20} /> Resumen de Venta
                        </h3>

                        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', marginBottom: '2.5rem' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--text-muted)' }}>
                                <span>Subtotal</span>
                                <span>${totalAmount.toFixed(2)}</span>
                            </div>
                            <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--text-muted)' }}>
                                <span>Impuestos (Incluidos)</span>
                                <span>$0.00</span>
                            </div>
                            <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--text-muted)', paddingBottom: '1.5rem', borderBottom: '1px dashed var(--border-subtle)' }}>
                                <span>Comisión Chakra</span>
                                <span style={{ color: 'var(--success)' }}>Gratis</span>
                            </div>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
                                <span style={{ fontWeight: 600 }}>Total</span>
                                <span style={{ fontSize: '2.5rem', fontWeight: 800, color: 'var(--text-main)', lineHeight: 1 }}>
                                    ${totalAmount.toFixed(2)}
                                </span>
                            </div>
                        </div>

                        <div style={{ background: 'rgba(61, 139, 255, 0.05)', borderRadius: '16px', padding: '1rem', marginBottom: '2.5rem', border: '1px solid rgba(61, 139, 255, 0.1)', display: 'flex', gap: '12px' }}>
                            <Info size={20} style={{ color: 'var(--accent-blue)', flexShrink: 0 }} />
                            <p style={{ fontSize: '0.85rem', color: 'rgba(61, 139, 255, 0.8)', lineHeight: 1.4 }}>
                                Al confirmar, se generará un código único que el agricultor podrá pagar desde su App Chakra.
                            </p>
                        </div>

                        <button
                            disabled={items.some(i => !i.name || i.price <= 0) || !farmerName}
                            onClick={handleSubmit}
                            className="btn-premium"
                            style={{ width: '100%', padding: '1.2rem', fontSize: '1.1rem', opacity: (items.some(i => !i.name || i.price <= 0) || !farmerName) ? 0.5 : 1 }}
                        >
                            Confirmar y Generar QR
                        </button>
                    </div>

                    <div style={{ marginTop: '2rem', display: 'flex', gap: '12px', padding: '0 1rem' }}>
                        <Tag size={18} style={{ color: 'var(--text-dim)' }} />
                        <p style={{ fontSize: '0.8rem', color: 'var(--text-dim)' }}>
                            Categoría sugerida: <span style={{ color: 'var(--text-muted)' }}>Insumos Agrícolas</span>
                        </p>
                    </div>
                </div>
            </div>

            {/* Search Modal */}
            {isSearchOpen && (
                <div className="search-modal-overlay" onClick={() => setIsSearchOpen(false)}>
                    <motion.div
                        className="search-modal"
                        onClick={e => e.stopPropagation()}
                        initial={{ opacity: 0, scale: 0.9, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                    >
                        <div className="search-modal-header">
                            <Search size={22} color="var(--accent-blue)" />
                            <input
                                autoFocus
                                className="search-modal-input"
                                placeholder="Buscar producto, herramienta o insumo..."
                                value={searchQuery}
                                onChange={e => {
                                    setSearchQuery(e.target.value);
                                    if (activeIdx !== null) {
                                        updateItem(items[activeIdx].id, { name: e.target.value });
                                    }
                                }}
                            />
                            <button className="icon-btn" onClick={() => setIsSearchOpen(false)} style={{ border: 'none', background: 'transparent' }}>
                                <X size={20} />
                            </button>
                        </div>

                        <div className="search-modal-results">
                            <div className="search-modal-section-title">Resultados Sugeridos</div>

                            {inventory
                                .filter(p => !searchQuery || p.name.toLowerCase().includes(searchQuery.toLowerCase()))
                                .slice(0, 8)
                                .map((product, pIdx) => (
                                    <div
                                        key={pIdx}
                                        className="search-item"
                                        onClick={() => activeIdx !== null && handleProductSelect(activeIdx, product)}
                                    >
                                        <div className="search-item-info">
                                            <div className="search-item-icon">
                                                <Tag size={20} />
                                            </div>
                                            <div>
                                                <p style={{ fontWeight: 600, fontSize: '1rem', color: 'var(--text-main)' }}>{product.name}</p>
                                                <p style={{ fontSize: '0.8rem', color: 'var(--text-dim)' }}>Último precio: ${product.lastPrice}</p>
                                            </div>
                                        </div>
                                        <div style={{ color: 'var(--accent-blue)', fontWeight: 700, fontSize: '1.1rem' }}>
                                            ${product.lastPrice.toFixed(2)}
                                        </div>
                                    </div>
                                ))
                            }

                            {searchQuery.length > 0 && inventory.filter(p => p.name.toLowerCase().includes(searchQuery.toLowerCase())).length === 0 && (
                                <div style={{ padding: '3rem 2rem', textAlign: 'center' }}>
                                    <div style={{ width: '60px', height: '60px', borderRadius: '50%', background: 'var(--bg-icon)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1rem' }}>
                                        <Search size={30} color="var(--text-dim)" />
                                    </div>
                                    <p style={{ color: 'var(--text-main)', fontSize: '1.1rem', fontWeight: 600, marginBottom: '8px' }}>"{searchQuery}" es un nuevo insumo</p>
                                    <p style={{ color: 'var(--text-dim)', fontSize: '0.9rem', maxWidth: '300px', margin: '0 auto 1.5rem' }}>
                                        No lo encontramos en tu inventario. Se guardará esta información para futuras ventas.
                                    </p>
                                    <button
                                        className="btn-premium"
                                        onClick={() => setIsSearchOpen(false)}
                                        style={{ background: 'var(--bg-icon)', color: 'var(--text-main)' }}
                                    >
                                        Continuar con "{searchQuery}"
                                    </button>
                                </div>
                            )}
                        </div>
                    </motion.div>
                </div>
            )}
        </motion.div>
    );
};

export default NewSale;
