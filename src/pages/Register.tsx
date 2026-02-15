import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate, Link } from 'react-router-dom';
import {
    Github,
    Chrome,
    ArrowRight,
    ArrowLeft,
    Check,
    Building2,
    UserCheck,
    CreditCard,
    Info,
    ShieldCheck
} from 'lucide-react';
import { useChakra } from '../context/ChakraContext';
import { useToast } from '../context/ToastContext.tsx';

import logo from '../assets/logoxchakra.png';

const Register = () => {
    const [step, setStep] = useState(1);
    const [formData, setFormData] = useState({
        // Paso 1
        email: '',
        password: '',
        // Paso 2
        razonSocial: '',
        ruc: '',
        direccion: '',
        rubro: '',
        representante: '',
        beneficiarioFinal: '',
        // Paso 3
        banco: '',
        cuentaBancaria: '',
        ticketPromedio: '',
        volumenMensual: '',
    });

    const navigate = useNavigate();
    const { login } = useChakra();
    const { showToast } = useToast();


    const handleNext = () => setStep(s => s + 1);
    const handleBack = () => setStep(s => s - 1);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        login(formData.razonSocial || 'Mi Tienda');
        showToast({
            type: 'success',
            title: 'Registro Completado',
            message: 'Tu tienda ha sido registrada exitosamente. Bienvenido a Chakra.'
        });
        navigate('/');
    };

    const steps = [
        { id: 1, label: 'Cuenta', icon: UserCheck },
        { id: 2, label: 'Legal (KYB)', icon: Building2 },
        { id: 3, label: 'Operativo', icon: CreditCard },
    ];

    return (
        <div className="login-container">
            {/* Sidebar Onboarding */}
            <div className="login-left" style={{ flex: 0.8 }}>
                <div style={{ position: 'absolute', top: '3rem', left: '3rem' }}>
                    <Link to="/login" style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'white', textDecoration: 'none' }}>
                        {/* <div style={{ width: '32px', height: '32px', background: 'white', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'black', fontWeight: 900 }}>C</div> */}
                        {/* <span style={{ fontWeight: 700, fontSize: '1.2rem' }}>Chakra Link</span> */}
                        <img src={logo} alt="" style={{ height: '72px' }} />
                    </Link>
                </div>

                <div style={{ maxWidth: '400px' }}>
                    <h1 style={{ fontSize: '2.5rem', color: 'white', fontWeight: 700, marginBottom: '1.5rem', lineHeight: 1.2 }}>
                        Registro de <br />Nueva Tienda
                    </h1>
                    <p style={{ color: 'rgba(255,255,255,0.6)', marginBottom: '3rem' }}>
                        Únete a la red Chakra para financiar a tus agricultores con respaldo institucional.
                    </p>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                        {steps.map((s) => (
                            <div key={s.id} style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', opacity: step >= s.id ? 1 : 0.4, transition: '0.3s' }}>
                                <div style={{
                                    width: '40px',
                                    height: '40px',
                                    borderRadius: '12px',
                                    background: step > s.id ? 'var(--success)' : (step === s.id ? '#fff' : 'rgba(255,255,255,0.1)'),
                                    color: step === s.id ? '#000' : '#fff',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    fontWeight: 700
                                }}>
                                    {step > s.id ? <Check size={20} /> : s.id}
                                </div>
                                <div>
                                    <p style={{ fontWeight: 600, color: '#fff', fontSize: '0.95rem' }}>{s.label}</p>
                                    <p style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.5)' }}>En progreso</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                <div style={{ position: 'absolute', bottom: '3rem', left: '3rem', display: 'flex', alignItems: 'center', gap: '10px', color: 'rgba(255,255,255,0.4)', fontSize: '0.8rem' }}>
                    <ShieldCheck size={16} /> Datos protegidos por SBS & Prevención LA/FT
                </div>
            </div>

            {/* Form Area */}
            <div className="login-right">
                <div className="login-form-wrapper" style={{ maxWidth: '500px' }}>
                    <AnimatePresence mode="wait">
                        {step === 1 && (
                            <motion.div
                                key="step1"
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -20 }}
                            >
                                <div style={{ marginBottom: '2rem' }}>
                                    <h2 style={{ fontSize: '1.8rem', color: '#fff', marginBottom: '0.5rem' }}>Crea tu cuenta</h2>
                                    <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.9rem' }}>Comencemos con tus credenciales de acceso.</p>
                                </div>

                                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '2rem' }}>
                                    <button className="social-btn"><Chrome size={18} /> Google</button>
                                    <button className="social-btn"><Github size={18} /> Github</button>
                                </div>

                                <div className="or-divider" style={{ margin: '2rem 0' }}>O registrar con correo</div>

                                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                                    <div>
                                        <label className="auth-label">Correo Electrónico</label>
                                        <input type="email" placeholder="nombre@tienda.com" className="auth-input" />
                                    </div>
                                    <div>
                                        <label className="auth-label">Contraseña</label>
                                        <input type="password" placeholder="Mínimo 8 caracteres" className="auth-input" />
                                    </div>
                                    <button className="btn-premium" style={{ width: '100%', background: '#fff', color: '#000' }} onClick={handleNext}>
                                        Siguiente paso <ArrowRight size={18} />
                                    </button>
                                </div>
                            </motion.div>
                        )}

                        {step === 2 && (
                            <motion.div
                                key="step2"
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -20 }}
                            >
                                <div style={{ marginBottom: '2rem' }}>
                                    <h2 style={{ fontSize: '1.8rem', color: '#fff', marginBottom: '0.5rem' }}>Identidad Legal (KYB)</h2>
                                    <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.9rem' }}>Debida diligencia según normativa de transparencia.</p>
                                </div>

                                <div style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr', gap: '1rem', marginBottom: '1.25rem' }}>
                                    <div>
                                        <label className="auth-label">Razón Social</label>
                                        <input
                                            type="text"
                                            className="auth-input"
                                            placeholder="Ej. Agro Negocios S.A.C"
                                            onChange={(e) => setFormData({ ...formData, razonSocial: e.target.value })}
                                        />
                                    </div>
                                    <div>
                                        <label className="auth-label">RUC</label>
                                        <input type="text" className="auth-input" placeholder="20XXXXXXXXX" />
                                    </div>
                                </div>

                                <div style={{ marginBottom: '1.25rem' }}>
                                    <label className="auth-label">Dirección Real (Distrito/Región)</label>
                                    <input type="text" className="auth-input" placeholder="Av. Principal 123, Valle Alto" />
                                </div>

                                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1.25rem' }}>
                                    <div>
                                        <label className="auth-label">Representante Legal</label>
                                        <input type="text" className="auth-input" placeholder="Nombre completo" />
                                    </div>
                                    <div>
                                        <label className="auth-label">DNI Representante</label>
                                        <input type="text" className="auth-input" placeholder="Documento ID" />
                                    </div>
                                </div>

                                <div style={{ background: 'rgba(61, 139, 255, 0.05)', padding: '1rem', borderRadius: '12px', border: '1px solid rgba(61, 139, 255, 0.1)', marginBottom: '1.5rem' }}>
                                    <p style={{ fontSize: '0.75rem', color: 'var(--accent-blue)', display: 'flex', alignItems: 'center', gap: '6px', fontWeight: 600 }}>
                                        <Info size={14} /> Beneficiario Final
                                    </p>
                                    <p style={{ fontSize: '0.7rem', color: 'rgba(255,255,255,0.4)', marginTop: '4px' }}>
                                        Persona que posee {'>'}25% de la empresa o ejerce el control real.
                                    </p>
                                    <input type="text" className="auth-input" style={{ marginTop: '10px' }} placeholder="Nombre del beneficiario mayoritario" />
                                </div>

                                <div style={{ display: 'flex', gap: '1rem' }}>
                                    <button className="social-btn" style={{ flex: 1 }} onClick={handleBack}>
                                        <ArrowLeft size={18} /> Volver
                                    </button>
                                    <button className="btn-premium" style={{ flex: 2, background: '#fff', color: '#000' }} onClick={handleNext}>
                                        Continuar <ArrowRight size={18} />
                                    </button>
                                </div>
                            </motion.div>
                        )}

                        {step === 3 && (
                            <motion.div
                                key="step3"
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -20 }}
                            >
                                <div style={{ marginBottom: '2rem' }}>
                                    <h2 style={{ fontSize: '1.8rem', color: '#fff', marginBottom: '0.5rem' }}>Operación y Pagos</h2>
                                    <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.9rem' }}>Configura donde Chakra liquidará tus ventas.</p>
                                </div>

                                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1.25rem' }}>
                                    <div>
                                        <label className="auth-label">Banco</label>
                                        <select className="auth-input" style={{ appearance: 'none' }}>
                                            <option>BCP</option>
                                            <option>Interbank</option>
                                            <option>BBVA</option>
                                            <option>Scotiabank</option>
                                        </select>
                                    </div>
                                    <div>
                                        <label className="auth-label">Ticket Promedio (S/.)</label>
                                        <input type="number" className="auth-input" placeholder="Ej. 500" />
                                    </div>
                                </div>

                                <div style={{ marginBottom: '1.25rem' }}>
                                    <label className="auth-label">Cuenta Bancaria / CCI (Titular debe ser RUC)</label>
                                    <input type="text" className="auth-input" placeholder="002-XXXXXXXXXXXXX" />
                                </div>

                                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '2rem' }}>
                                    <div>
                                        <label className="auth-label">Ventas Mensuales Approx.</label>
                                        <input type="text" className="auth-input" placeholder="Ej. 50,000" />
                                    </div>
                                    <div>
                                        <label className="auth-label">N° de Agricultores</label>
                                        <input type="number" className="auth-input" placeholder="Ej. 100" />
                                    </div>
                                </div>

                                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '2rem' }}>
                                    <label style={{ display: 'flex', gap: '12px', cursor: 'pointer' }}>
                                        <input type="checkbox" style={{ accentColor: 'var(--accent-blue)' }} />
                                        <span style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.6)' }}>
                                            Acepto que mis datos sean verificados en listas de prevención LA/FT (OFAC, ONU, etc).
                                        </span>
                                    </label>
                                    <label style={{ display: 'flex', gap: '12px', cursor: 'pointer' }}>
                                        <input type="checkbox" style={{ accentColor: 'var(--accent-blue)' }} />
                                        <span style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.6)' }}>
                                            Declaro que mi actividad económica es real y lícita.
                                        </span>
                                    </label>
                                </div>

                                <div style={{ display: 'flex', gap: '1rem' }}>
                                    <button className="social-btn" style={{ flex: 1 }} onClick={handleBack}>
                                        <ArrowLeft size={18} /> Volver
                                    </button>
                                    <button className="btn-premium" style={{ flex: 2, background: '#fff', color: '#000' }} onClick={handleSubmit}>
                                        Finalizar Registro <Check size={18} />
                                    </button>
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>

                    <p style={{ marginTop: '2.5rem', textAlign: 'center', fontSize: '0.9rem', color: 'rgba(255,255,255,0.4)' }}>
                        ¿Ya tienes cuenta? <Link to="/login" style={{ color: '#fff', fontWeight: 600, textDecoration: 'none' }}>Inicia sesión</Link>
                    </p>
                </div>
            </div>
        </div>
    );
};

export default Register;
