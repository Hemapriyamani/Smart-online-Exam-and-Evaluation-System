import React from 'react';
import { useNavigate } from 'react-router-dom';
import { LogOut, Bell, User, LayoutGrid, FileText, BarChart2, Shield } from 'lucide-react';

const Navbar = () => {
    const navigate = useNavigate();
    const user = JSON.parse(localStorage.getItem('user') || '{"name": "Student", "role": "student"}');

    const handleLogout = () => {
        localStorage.removeItem('user');
        navigate('/login');
    };

    return (
        <nav style={{
            background: 'var(--bg-card)',
            borderBottom: '1px solid var(--glass-border)',
            padding: '0.75rem 0',
            position: 'sticky',
            top: 0,
            zIndex: 100
        }}>
            <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <div style={{
                        background: 'linear-gradient(135deg, var(--primary), var(--secondary))',
                        width: '36px',
                        height: '36px',
                        borderRadius: '10px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: 'white',
                        fontWeight: 'bold'
                    }}>SE</div>
                    <h2 style={{ fontSize: '1.25rem', margin: 0, letterSpacing: '-0.5px' }}>Smart Exam System</h2>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '2rem' }} className="desktop-only">
                    {user.role === 'admin' && (
                        <NavLink
                            icon={<Shield size={18} />}
                            active={window.location.pathname === '/admin'}
                            onClick={() => navigate('/admin')}
                        >
                            Admin
                        </NavLink>
                    )}

                    {user.role === 'instructor' && (
                        <NavLink
                            icon={<LayoutGrid size={18} />}
                            active={window.location.pathname === '/instructor'}
                            onClick={() => navigate('/instructor')}
                        >
                            Instructor
                        </NavLink>
                    )}

                    {user.role === 'student' && (
                        <>
                            <NavLink
                                icon={<LayoutGrid size={18} />}
                                active={window.location.pathname === '/dashboard'}
                                onClick={() => navigate('/dashboard')}
                            >
                                Dashboard
                            </NavLink>
                            <NavLink
                                icon={<FileText size={18} />}
                                active={window.location.pathname === '/exams'}
                                onClick={() => navigate('/exams')}
                            >
                                Exams
                            </NavLink>
                            <NavLink
                                icon={<BarChart2 size={18} />}
                                active={window.location.pathname === '/results'}
                                onClick={() => navigate('/results')}
                            >
                                Results
                            </NavLink>
                        </>
                    )}
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    <button className="btn" style={{ padding: '8px', background: 'transparent', color: 'var(--text-muted)' }}>
                        <Bell size={20} />
                    </button>

                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px', padding: '6px 12px', background: 'var(--bg-input)', borderRadius: 'var(--radius-md)' }}>
                        <div style={{ background: 'var(--bg-dark)', padding: '4px', borderRadius: '50%' }}>
                            <User size={16} color="var(--primary)" />
                        </div>
                        <div style={{ display: 'flex', flexDirection: 'column' }}>
                            <span style={{ fontSize: '0.85rem', fontWeight: 600, lineHeight: 1 }}>{user.name}</span>
                            <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)', textTransform: 'capitalize' }}>{user.role}</span>
                        </div>
                    </div>

                    <button onClick={handleLogout} className="btn" style={{ color: 'var(--text-muted)', padding: '8px' }} title="Logout">
                        <LogOut size={20} />
                    </button>
                </div>
            </div>
        </nav>
    );
};

const NavLink = ({ children, icon, active, onClick }) => (
    <span
        onClick={onClick}
        style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            cursor: 'pointer',
            color: active ? 'white' : 'var(--text-muted)',
            fontWeight: active ? 500 : 400,
            padding: '8px 12px',
            borderRadius: '8px',
            background: active ? 'rgba(99, 102, 241, 0.1)' : 'transparent',
            transition: 'all 0.2s'
        }}
    >
        {icon}
        {children}
    </span>
);

export default Navbar;
