import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import type { Toast, ToastType } from '../context/ToastContext';
import {
    CheckCircle2,
    AlertCircle,
    Info,
    AlertTriangle,
    X
} from 'lucide-react';

interface ToastContainerProps {
    toasts: Toast[];
    onRemove: (id: string) => void;
}

export const ToastContainer: React.FC<ToastContainerProps> = ({ toasts, onRemove }) => {
    return (
        <div style={{
            position: 'fixed',
            top: '24px',
            right: '24px',
            zIndex: 9999,
            display: 'flex',
            flexDirection: 'column',
            gap: '12px',
            pointerEvents: 'none',
            maxWidth: 'calc(100% - 48px)',
            width: '400px'
        }}>
            <AnimatePresence mode="popLayout">
                {toasts.map((toast) => (
                    <ToastItem key={toast.id} toast={toast} onRemove={() => onRemove(toast.id)} />
                ))}
            </AnimatePresence>
        </div>
    );
};

const ToastItem: React.FC<{ toast: Toast; onRemove: () => void }> = ({ toast, onRemove }) => {
    const icons = {
        success: <CheckCircle2 size={20} />,
        error: <AlertCircle size={20} />,
        info: <Info size={20} />,
        warning: <AlertTriangle size={20} />
    };

    const colors = {
        success: {
            icon: 'var(--accent-green)',
            bg: 'rgba(34, 197, 94, 0.05)',
            border: 'rgba(34, 197, 94, 0.1)',
            iconBg: 'rgba(34, 197, 94, 0.1)'
        },
        error: {
            icon: 'var(--error)',
            bg: 'rgba(239, 68, 68, 0.05)',
            border: 'rgba(239, 68, 68, 0.1)',
            iconBg: 'rgba(239, 68, 68, 0.1)'
        },
        info: {
            icon: 'var(--accent-blue)',
            bg: 'rgba(61, 139, 255, 0.05)',
            border: 'rgba(61, 139, 255, 0.1)',
            iconBg: 'rgba(61, 139, 255, 0.1)'
        },
        warning: {
            icon: 'var(--accent-orange)',
            bg: 'rgba(249, 115, 22, 0.05)',
            border: 'rgba(249, 115, 22, 0.1)',
            iconBg: 'rgba(249, 115, 22, 0.1)'
        }
    };

    const config = colors[toast.type as ToastType] || colors.info;

    return (
        <motion.div
            layout
            initial={{ opacity: 0, x: 50, scale: 0.9 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95, transition: { duration: 0.2 } }}
            style={{
                pointerEvents: 'auto',
                background: 'var(--bg-card)',
                border: `1px solid ${config.border}`,
                borderRadius: '20px',
                padding: '16px',
                display: 'flex',
                gap: '16px',
                boxShadow: '0 10px 30px rgba(0,0,0,0.15)',
                position: 'relative',
                overflow: 'hidden',
                backdropFilter: 'blur(12px)',
                WebkitBackdropFilter: 'blur(12px)',
                backgroundImage: `linear-gradient(135deg, ${config.bg} 0%, transparent 100%)`
            }}
        >
            {/* Colored edge accent */}
            <div style={{
                position: 'absolute',
                left: 0,
                top: 0,
                bottom: 0,
                width: '4px',
                background: config.icon
            }} />

            <div style={{
                width: '40px',
                height: '40px',
                borderRadius: '12px',
                background: config.iconBg,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: config.icon,
                flexShrink: 0
            }}>
                {icons[toast.type as ToastType]}
            </div>

            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '4px' }}>
                {toast.title && (
                    <h4 style={{
                        margin: 0,
                        fontSize: '1rem',
                        fontWeight: 600,
                        color: 'var(--text-main)',
                        fontFamily: 'var(--font-heading)'
                    }}>
                        {toast.title}
                    </h4>
                )}
                <p style={{
                    margin: 0,
                    fontSize: '0.9rem',
                    color: 'var(--text-muted)',
                    lineHeight: 1.4
                }}>
                    {toast.message}
                </p>

                {toast.action && (
                    <button
                        onClick={toast.action.onClick}
                        style={{
                            marginTop: '8px',
                            padding: '6px 16px',
                            background: 'transparent',
                            border: `1px solid var(--border-subtle)`,
                            borderRadius: '10px',
                            fontSize: '0.85rem',
                            fontWeight: 600,
                            color: 'var(--text-main)',
                            width: 'fit-content'
                        }}
                    >
                        {toast.action.label}
                    </button>
                )}
            </div>

            <button
                onClick={onRemove}
                style={{
                    padding: '4px',
                    color: 'var(--text-dim)',
                    alignSelf: 'flex-start'
                }}
            >
                <X size={18} />
            </button>
        </motion.div >
    );
};
