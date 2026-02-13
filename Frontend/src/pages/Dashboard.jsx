import React, { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import { CheckCircle, AlertCircle, TrendingUp } from 'lucide-react';

const Dashboard = () => {
    const user = JSON.parse(localStorage.getItem('user') || '{"name": "Student", "role": "student"}');
    const [lastResult, setLastResult] = useState(null);

    useEffect(() => {
        // Fetch student's results to identify weak areas
        fetch('http://localhost:5000/api/exams/results/all')
            .then(res => res.json())
            .then(data => {
                if (data && data.length > 0) {
                    setLastResult(data[data.length - 1]);
                }
            })
            .catch(err => console.error("Error fetching results", err));
    }, []);

    return (
        <div style={{ minHeight: '100vh', background: 'var(--bg-dark)' }}>
            <Navbar />

            <main className="container" style={{ paddingTop: '2rem', paddingBottom: '4rem' }}>
                <div className="animate-fade-in">
                    <header style={{ marginBottom: '2rem' }}>
                        <h1 style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>Welcome back, {user.name} 👋</h1>
                        <p style={{ color: 'var(--text-muted)' }}>Here's your performance overview.</p>
                    </header>

                    {/* Stats Grid */}
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1.5rem', marginBottom: '3rem' }}>
                        <StatCard
                            title="Recent Score"
                            value={lastResult ? `${lastResult.score}%` : "N/A"}
                            icon={<TrendingUp color="var(--primary)" />}
                            trend={lastResult ? `Taken on ${new Date(lastResult.dateTaken).toLocaleDateString()}` : "No exams yet"}
                        />
                        <StatCard
                            title="Completed"
                            value="14"
                            icon={<CheckCircle color="var(--secondary)" />}
                            trend="92% completion rate"
                        />
                        <StatCard
                            title="Focus Areas"
                            value={lastResult && lastResult.weakAreas ? lastResult.weakAreas.split(',').length : "0"}
                            icon={<AlertCircle color="#ef4444" />}
                            trend="Identified from last exam"
                        />
                    </div>

                    {/* Content Section */}
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '2rem' }}>

                        {/* Weak Areas Section */}
                        {lastResult && lastResult.weakAreas && (
                            <section className="card" style={{ padding: '2rem', borderTop: '4px solid #ef4444' }}>
                                <h3 style={{ marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '10px', color: '#ef4444' }}>
                                    <AlertCircle size={24} /> Personalized Weak Area Identification
                                </h3>
                                <p style={{ color: 'var(--text-muted)', marginBottom: '1.5rem' }}>
                                    Our AI analyzed your performance in <strong>{lastResult.examTitle}</strong> and identified the following topics where your accuracy was below 50%:
                                </p>
                                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
                                    {lastResult.weakAreas.split(',').map((topic, i) => (
                                        <span key={i} style={{
                                            background: 'rgba(239, 68, 68, 0.1)',
                                            color: '#ef4444',
                                            padding: '8px 16px',
                                            borderRadius: '20px',
                                            fontWeight: 600,
                                            fontSize: '0.9rem',
                                            border: '1px solid rgba(239, 68, 68, 0.2)'
                                        }}>
                                            {topic.trim()}
                                        </span>
                                    ))}
                                </div>
                            </section>
                        )}

                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>
                            <div className="card" style={{ padding: '1.5rem', background: 'linear-gradient(180deg, var(--bg-card) 0%, rgba(99, 102, 241, 0.05) 100%)' }}>
                                <h3 style={{ marginBottom: '1rem', fontSize: '1.1rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
                                    <TrendingUp size={18} color="var(--accent)" /> Growth & Badges
                                </h3>

                                <div style={{ display: 'flex', gap: '10px', marginBottom: '1.5rem' }}>
                                    <Badge icon="🔥" label="3 Day Streak" color="#f59e0b" />
                                    <Badge icon="🏆" label="Top 5%" color="#ec4899" />
                                </div>

                                <div style={{ marginBottom: '1rem' }}>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', marginBottom: '5px', color: 'var(--text-muted)' }}>
                                        <span>Weekly Progress</span>
                                        <span>850 / 1000 XP</span>
                                    </div>
                                    <div style={{ height: '8px', background: 'var(--bg-input)', borderRadius: '4px', overflow: 'hidden' }}>
                                        <div style={{ width: '85%', height: '100%', background: 'var(--primary)', borderRadius: '4px' }}></div>
                                    </div>
                                </div>
                            </div>

                            <div>
                                <h3 style={{ marginBottom: '1rem', fontSize: '1.1rem' }}>Recent Activity</h3>
                                <div className="card" style={{ padding: '1.5rem' }}>
                                    <ActivityItem text="Completed Java Finals" time="2 hours ago" score="92%" />
                                    <ActivityItem text="Practice Test: Algorithms" time="Yesterday" score="78%" />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
};

const StatCard = ({ title, value, icon, trend }) => (
    <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start' }}>
            <span style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>{title}</span>
            <div style={{ background: 'var(--bg-input)', padding: '8px', borderRadius: '8px' }}>{icon}</div>
        </div>
        <div style={{ fontSize: '2.5rem', fontWeight: 700, lineHeight: 1 }}>{value}</div>
        <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{trend}</div>
    </div>
);

const ActivityItem = ({ text, time, score }) => (
    <div style={{ padding: '10px 0', borderBottom: '1px solid var(--glass-border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
            <div style={{ fontWeight: 500 }}>{text}</div>
            <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{time}</div>
        </div>
        {score && <div style={{ fontWeight: 700, color: 'var(--secondary)' }}>{score}</div>}
    </div>
);

const Badge = ({ icon, label, color }) => (
    <div style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        flex: 1,
        padding: '10px',
        background: 'var(--bg-card)',
        border: `1px solid ${color}40`,
        borderRadius: 'var(--radius-md)',
        textAlign: 'center'
    }}>
        <div style={{ fontSize: '1.2rem', marginBottom: '5px' }}>{icon}</div>
        <div style={{ fontSize: '0.7rem', fontWeight: 600, color: 'var(--text-main)' }}>{label}</div>
    </div>
);

export default Dashboard;
