import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { BookOpen, ShieldCheck, User, Lock, ArrowRight } from 'lucide-react';

const Login = () => {
    const navigate = useNavigate();
    const [mode, setMode] = useState('login'); // 'login', 'signup', 'forgot'
    const [role, setRole] = useState('student');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [name, setName] = useState(''); // New field for signup
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);

        if (mode === 'forgot') {
            // Mock Forgot Password
            setTimeout(() => {
                alert('Password reset link sent to ' + email);
                setMode('login');
                setLoading(false);
            }, 1000);
            return;
        }

        if (mode === 'signup') {
            // Mock Signup
            setTimeout(() => {
                alert('Account created! Please sign in.');
                setMode('login');
                setLoading(false);
            }, 1000);
            return;
        }

        // Login Logic
        try {
            const response = await fetch('http://localhost:5000/api/auth/login', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email, password, role }),
            });

            const data = await response.json();

            if (data.success) {
                localStorage.setItem('user', JSON.stringify({ ...data.user, role }));
                if (role === 'instructor') navigate('/instructor');
                else if (role === 'admin') navigate('/admin');
                else navigate('/dashboard');
            } else {
                alert('Login failed');
            }
        } catch (err) {
            alert('Connection error. Ensure backend is running.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div style={{ display: 'flex', minHeight: '100vh' }}>
            {/* Left Side (Same as before) ... */}
            <div style={{ flex: 1, background: 'linear-gradient(135deg, var(--primary) 0%, #3b82f6 50%, var(--secondary) 100%)', display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: '4rem', position: 'relative', overflow: 'hidden' }} className="desktop-only">
                {/* ... (Decorations kept simple for brevity) ... */}
                <div style={{ position: 'relative', zIndex: 10, color: 'white' }}>
                    <h1 style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>Smart Exam System</h1>
                    <p style={{ opacity: 0.8 }}>Secure, Intelligent, and Reliable Assessment Platform.</p>
                </div>
            </div>

            {/* Right Side */}
            <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'var(--bg-dark)', padding: '2rem' }}>
                <div className="glass-panel" style={{ width: '100%', maxWidth: '480px', padding: '3rem' }}>

                    <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
                        <h2 style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>
                            {mode === 'login' ? 'Welcome Back' : mode === 'signup' ? 'Create Account' : 'Reset Password'}
                        </h2>
                        <p style={{ color: 'var(--text-muted)' }}>
                            {mode === 'login' ? 'Enter your details to access your account' : mode === 'signup' ? 'Join the platform today' : 'Enter email to receive reset link'}
                        </p>
                    </div>

                    {mode !== 'forgot' && (
                        <div style={{ display: 'flex', background: 'var(--bg-input)', padding: '5px', borderRadius: 'var(--radius-md)', marginBottom: '2rem' }}>
                            <RoleButton active={role === 'student'} onClick={() => setRole('student')}>Student</RoleButton>
                            <RoleButton active={role === 'instructor'} onClick={() => setRole('instructor')}>Instructor</RoleButton>
                            <RoleButton active={role === 'admin'} onClick={() => setRole('admin')}>Admin</RoleButton>
                        </div>
                    )}

                    <form onSubmit={handleSubmit}>

                        {mode === 'signup' && (
                            <div className="input-group">
                                <label className="input-label">Full Name</label>
                                <input className="input-field" placeholder="John Doe" value={name} onChange={e => setName(e.target.value)} required />
                            </div>
                        )}

                        <div className="input-group">
                            <label className="input-label">Email Address</label>
                            <input type="email" className="input-field" placeholder="name@university.edu" value={email} onChange={e => setEmail(e.target.value)} required />
                        </div>

                        {mode !== 'forgot' && (
                            <div className="input-group">
                                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                                    <label className="input-label">Password</label>
                                    {mode === 'login' && <span onClick={() => setMode('forgot')} style={{ fontSize: '0.8rem', color: 'var(--primary)', cursor: 'pointer' }}>Forgot?</span>}
                                </div>
                                <input type="password" className="input-field" placeholder="••••••••" value={password} onChange={e => setPassword(e.target.value)} required />
                            </div>
                        )}

                        <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '1rem' }} disabled={loading}>
                            {loading ? 'Processing...' : mode === 'login' ? 'Sign In' : mode === 'signup' ? 'Sign Up' : 'Send Reset Link'}
                        </button>
                    </form>

                    <div style={{ marginTop: '2rem', textAlign: 'center', fontSize: '0.9rem', color: 'var(--text-muted)' }}>
                        {mode === 'login' ? (
                            <p>Don't have an account? <span onClick={() => setMode('signup')} style={{ color: 'var(--primary)', cursor: 'pointer', fontWeight: 600 }}>Sign Up</span></p>
                        ) : (
                            <p>Already have an account? <span onClick={() => setMode('login')} style={{ color: 'var(--primary)', cursor: 'pointer', fontWeight: 600 }}>Sign In</span></p>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

// Helper Components
const FeatureRow = ({ icon, text }) => (
    <div style={{ display: 'flex', alignItems: 'center', gap: '15px', background: 'rgba(255,255,255,0.05)', padding: '15px', borderRadius: '10px' }}>
        <div style={{ color: 'var(--secondary)' }}>{icon}</div>
        <span style={{ fontSize: '1.1rem', fontWeight: 500 }}>{text}</span>
    </div>
);

const RoleButton = ({ children, active, onClick }) => (
    <div
        onClick={onClick}
        style={{
            flex: 1,
            textAlign: 'center',
            padding: '8px',
            borderRadius: '6px',
            cursor: 'pointer',
            background: active ? 'var(--primary)' : 'transparent',
            color: active ? 'white' : 'var(--text-muted)',
            fontWeight: 500,
            transition: 'all 0.2s'
        }}
    >
        {children}
    </div>
);

// Add CSS media query for responsive layout
const style = document.createElement('style');
style.textContent = `
  @media (max-width: 900px) {
    .desktop-only { display: none !important; }
  }
`;
document.head.appendChild(style);

export default Login;
