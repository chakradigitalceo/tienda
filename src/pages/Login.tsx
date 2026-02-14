import { useState } from 'react';
import { useChakra } from '../context/ChakraContext.tsx';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Mail, Lock, ArrowRight, Github, Chrome } from 'lucide-react';

const Login = () => {
    const [storeName, setStoreName] = useState('Agropecuaria El Valle');
    const { login } = useChakra();
    const navigate = useNavigate();

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        login(storeName);
        navigate('/');
    };

    return (
        <div className="login-container">
            {/* Left Side: Brand & Social Proof */}
            <div className="login-left">
                <div style={{ position: 'absolute', top: '4rem', left: '4rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px', color: 'white' }}>
                        <div style={{
                            width: '40px',
                            height: '40px',
                            background: 'white',
                            borderRadius: '10px',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            color: 'black',
                            fontWeight: 900,
                            fontSize: '1.2rem'
                        }}>C</div>
                        <span style={{ fontWeight: 700, fontSize: '1.5rem', letterSpacing: '-0.5px' }}>Chakra Link</span>
                    </div>
                </div>

                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.2 }}
                >
                    <h1 style={{ fontSize: '4rem', color: 'white', marginBottom: '1.5rem', lineHeight: 1.1 }}>
                        Transformando datos <br />en crecimiento.
                    </h1>
                    <p style={{ fontSize: '1.1rem', color: 'rgba(255,255,255,0.7)', maxWidth: '500px', marginBottom: '3rem' }}>
                        La plataforma que conecta el comercio con el ecosistema financiero de Chakra para impulsar a los productores.
                    </p>

                    <div style={{ display: 'flex', gap: '20px' }}>
                        <div style={{ background: 'rgba(255,255,255,0.1)', padding: '1.5rem', borderRadius: '20px', border: '1px solid rgba(255,255,255,0.1)', flex: 1 }}>
                            <p style={{ fontSize: '1.5rem', fontWeight: 700, color: 'white', marginBottom: '4px' }}>+2.5k</p>
                            <p style={{ fontSize: '0.85rem', color: 'rgba(255,255,255,0.6)' }}>Tiendas conectadas</p>
                        </div>
                        <div style={{ background: 'rgba(255,255,255,0.1)', padding: '1.5rem', borderRadius: '20px', border: '1px solid rgba(255,255,255,0.1)', flex: 1 }}>
                            <p style={{ fontSize: '1.5rem', fontWeight: 700, color: 'white', marginBottom: '4px' }}>99%</p>
                            <p style={{ fontSize: '0.85rem', color: 'rgba(255,255,255,0.6)' }}>Confianza</p>
                        </div>
                    </div>
                </motion.div>
            </div>

            {/* Right Side: Login Form */}
            <div className="login-right">
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="login-form-wrapper"
                >
                    <div style={{ marginBottom: '2.5rem' }}>
                        <h2 style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>Bienvenido de nuevo</h2>
                        <p style={{ color: 'var(--text-muted)' }}>Ingresa tus credenciales para continuar</p>
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '2rem' }}>
                        <button className="btn-ghost" style={{ display: 'flex', gap: '10px', fontSize: '0.9rem' }}>
                            <Chrome size={20} /> Google
                        </button>
                        <button className="btn-ghost" style={{ display: 'flex', gap: '10px', fontSize: '0.9rem' }}>
                            <Github size={20} /> Github
                        </button>
                    </div>

                    <div style={{ position: 'relative', textAlign: 'center', marginBottom: '2rem' }}>
                        <hr style={{ border: 'none', borderTop: '1px solid var(--border-subtle)' }} />
                        <span style={{
                            position: 'absolute',
                            top: '50%',
                            left: '50%',
                            transform: 'translate(-50%, -50%)',
                            background: 'var(--bg-card)',
                            padding: '0 1rem',
                            color: 'var(--text-dim)',
                            fontSize: '0.8rem'
                        }}>O continuar con</span>
                    </div>

                    <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                        <div>
                            <label style={{ display: 'block', fontSize: '0.9rem', marginBottom: '8px', color: 'var(--text-muted)' }}>Nombre de la Tienda</label>
                            <div style={{ position: 'relative' }}>
                                <Mail size={18} style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-dim)' }} />
                                <input
                                    type="text"
                                    placeholder="ej. Agropecuaria El Valle"
                                    value={storeName}
                                    onChange={(e) => setStoreName(e.target.value)}
                                    style={{
                                        width: '100%',
                                        padding: '14px 14px 14px 48px',
                                        borderRadius: '12px',
                                        background: 'var(--bg-input)',
                                        border: '1px solid var(--border-subtle)',
                                        color: 'var(--text-main)',
                                        outline: 'none',
                                        fontSize: '0.95rem'
                                    }}
                                />
                            </div>
                        </div>

                        <div>
                            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                                <label style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>Contraseña</label>
                                <a href="#" style={{ fontSize: '0.85rem', color: 'var(--accent-blue)', textDecoration: 'none' }}>¿Olvidaste tu contraseña?</a>
                            </div>
                            <div style={{ position: 'relative' }}>
                                <Lock size={18} style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-dim)' }} />
                                <input
                                    type="password"
                                    placeholder="••••••••"
                                    defaultValue="password123"
                                    disabled
                                    style={{
                                        width: '100%',
                                        padding: '14px 14px 14px 48px',
                                        borderRadius: '12px',
                                        background: 'var(--bg-input)',
                                        border: '1px solid var(--border-subtle)',
                                        color: 'var(--text-dim)',
                                        outline: 'none',
                                        fontSize: '0.95rem'
                                    }}
                                />
                            </div>
                        </div>

                        <button
                            type="submit"
                            className="btn-premium"
                            style={{
                                width: '100%',
                                padding: '14px',
                                marginTop: '1rem',
                                fontSize: '1rem'
                            }}
                        >
                            Ingresar <ArrowRight size={20} />
                        </button>
                    </form>

                    <p style={{ marginTop: '2.5rem', textAlign: 'center', fontSize: '0.9rem', color: 'var(--text-muted)' }}>
                        ¿No tienes una cuenta? <a href="#" style={{ color: 'var(--text-main)', fontWeight: 600, textDecoration: 'none' }}>Solicitar acceso</a>
                    </p>
                </motion.div>
            </div>
        </div>
    );
};

export default Login;
