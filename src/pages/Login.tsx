import { useState } from 'react';
import { useChakra } from '../context/ChakraContext.tsx';
import { useNavigate, Link } from 'react-router-dom';
import { useToast } from '../context/ToastContext.tsx';

import { motion } from 'framer-motion';
import { Github, Chrome, EyeOff, Mail, Lock, ArrowRight } from 'lucide-react';
import logo from '../assets/logoxchakra.png';

const Login = () => {
    const [storeName, setStoreName] = useState('agropecuariaelvalle@gmail.com');
    const { login } = useChakra();
    const navigate = useNavigate();
    const { showToast } = useToast();


    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        login(storeName);
        showToast({
            type: 'success',
            title: 'Inicio de Sesión',
            message: `Bienvenido de nuevo, ${storeName}`
        });
        navigate('/');
    };

    return (
        <div className="login-container">
            {/* Left Side: Brand Design */}
            <div className="login-left">
                <div style={{ position: 'absolute', top: '4rem', left: '4rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px', color: 'white' }}>
                        <img src={logo} alt="" style={{ height: '72px' }} />

                    </div>
                </div>

                <div style={{ maxWidth: '600px' }}>
                    <motion.h1
                        initial={{ opacity: 0, x: -30 }}
                        animate={{ opacity: 1, x: 0 }}
                        style={{ fontSize: '3.5rem', color: 'white', fontWeight: 700, marginBottom: '1.5rem', lineHeight: 1.1 }}
                    >
                        Bienvenido al <br />Ecosistema Chakra
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0, x: -30 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.1 }}
                        style={{ fontSize: '1.1rem', color: 'rgba(255,255,255,0.6)', maxWidth: '450px' }}
                    >
                        Gestiona tus ventas, financia a tus agricultores y haz crecer tu negocio con tecnología conectada.
                    </motion.p>
                </div>

                <div style={{ position: 'absolute', bottom: '4rem', left: '4rem', display: 'flex', gap: '2rem' }}>
                    <div>
                        <p style={{ color: 'white', fontSize: '1.5rem', fontWeight: 700, marginBottom: '4px' }}>+2,500</p>
                        <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.85rem' }}>Tiendas Activas</p>
                    </div>
                    <div>
                        <p style={{ color: 'white', fontSize: '1.5rem', fontWeight: 700, marginBottom: '4px' }}>S/ 50M</p>
                        <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.85rem' }}>Financiado</p>
                    </div>
                </div>
            </div>

            {/* Right Side: Simple Login Form */}
            <div className="login-right">
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="login-form-wrapper"
                >
                    <div style={{ marginBottom: '2.5rem' }}>
                        <h2 style={{ fontSize: '2rem', fontWeight: 700, marginBottom: '0.6rem', color: '#fff' }}>Iniciar Sesión</h2>
                        <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.9rem' }}>Ingresa tus credenciales para acceder a tu panel.</p>
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '2rem' }}>
                        <button className="social-btn">
                            <Chrome size={18} color="#EA4335" /> Google
                        </button>
                        <button className="social-btn">
                            <Github size={18} /> Github
                        </button>
                    </div>

                    <div className="or-divider" style={{ margin: '2rem 0' }}>O con tu correo</div>

                    <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                        <div>
                            <label className="auth-label">Correo Electrónico</label>
                            <div style={{ position: 'relative' }}>
                                <Mail size={18} style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)', color: 'rgba(255,255,255,0.2)' }} />
                                <input
                                    type="email"
                                    placeholder="ej. contacto@tienda.com"
                                    className="auth-input"
                                    style={{ paddingLeft: '48px' }}
                                    value={storeName}
                                    onChange={(e) => setStoreName(e.target.value)}
                                />
                            </div>
                        </div>

                        <div>
                            <label className="auth-label">Contraseña</label>
                            <div style={{ position: 'relative' }}>
                                <Lock size={18} style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)', color: 'rgba(255,255,255,0.2)' }} />
                                <input
                                    type="password"
                                    placeholder="Tu contraseña"
                                    className="auth-input"
                                    style={{ paddingLeft: '48px' }}
                                    defaultValue="password123"
                                />
                                <EyeOff size={18} style={{ position: 'absolute', right: '16px', top: '50%', transform: 'translateY(-50%)', color: 'rgba(255,255,255,0.2)', cursor: 'pointer' }} />
                            </div>
                            <div style={{ textAlign: 'right', marginTop: '8px' }}>
                                <a href="#" style={{ fontSize: '0.8rem', color: 'var(--accent-blue)', textDecoration: 'none' }}>¿Olvidaste tu contraseña?</a>
                            </div>
                        </div>

                        <button
                            type="submit"
                            className="btn-premium"
                            style={{
                                width: '100%',
                                padding: '14px',
                                background: '#fff',
                                color: '#000',
                                fontWeight: 700,
                                borderRadius: '12px'
                            }}
                        >
                            Ingresar al Sistema <ArrowRight size={18} />
                        </button>
                    </form>

                    <p style={{ marginTop: '2.5rem', textAlign: 'center', fontSize: '0.95rem', color: 'rgba(255,255,255,0.5)' }}>
                        ¿Aún no tienes cuenta? <Link to="/register" style={{ color: '#fff', fontWeight: 600, textDecoration: 'none' }}>Regístrate aquí</Link>
                    </p>
                </motion.div>
            </div>
        </div>
    );
};

export default Login;
