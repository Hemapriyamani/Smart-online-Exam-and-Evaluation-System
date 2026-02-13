import React from 'react';
import Navbar from '../components/Navbar';
import { FileText, Clock, ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const ExamsPage = () => {
    const navigate = useNavigate();

    // Mock Data for Exams List
    const exams = [
        { id: 1, subject: "Advanced Data Structures", code: "CS-401", duration: "20 mins", questions: 4, status: "Live Now", color: "var(--primary)" },
        { id: 2, subject: "Software Engineering", code: "SE-202", duration: "60 mins", questions: 30, status: "Coming Soon", color: "var(--secondary)" },
        { id: 3, subject: "Database Management", code: "DB-301", duration: "45 mins", questions: 25, status: "Coming Soon", color: "var(--accent)" },
    ];

    return (
        <div style={{ minHeight: '100vh', background: 'var(--bg-dark)' }}>
            <Navbar />

            <main className="container animate-fade-in" style={{ paddingTop: '2rem', paddingBottom: '4rem' }}>
                <header style={{ marginBottom: '2rem' }}>
                    <h1 style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>Available Exams</h1>
                    <p style={{ color: 'var(--text-muted)' }}>Select an exam to start your assessment.</p>
                </header>

                <div style={{ display: 'grid', gap: '1.5rem' }}>
                    {exams.map((exam) => (
                        <div key={exam.id} className="card" style={{
                            display: 'flex',
                            justifyContent: 'space-between',
                            alignItems: 'center',
                            borderLeft: `4px solid ${exam.color}`,
                            padding: '1.5rem'
                        }}>
                            <div>
                                <div style={{ display: 'flex', gap: '10px', alignItems: 'center', marginBottom: '5px' }}>
                                    <span style={{ background: 'rgba(255,255,255,0.1)', fontSize: '0.7rem', padding: '2px 6px', borderRadius: '4px' }}>{exam.code}</span>
                                    <h3 style={{ margin: 0, fontSize: '1.2rem' }}>{exam.subject}</h3>
                                </div>
                                <div style={{ color: 'var(--text-muted)', fontSize: '0.9rem', display: 'flex', gap: '15px' }}>
                                    <span style={{ display: 'flex', alignItems: 'center', gap: '5px' }}><Clock size={14} /> {exam.duration}</span>
                                    <span>•</span>
                                    <span style={{ display: 'flex', alignItems: 'center', gap: '5px' }}><FileText size={14} /> {exam.questions} Questions</span>
                                </div>
                            </div>
                            <div style={{ textAlign: 'right' }}>
                                <div style={{ color: exam.color, fontWeight: 600, marginBottom: '10px' }}>{exam.status}</div>
                                <button
                                    className="btn btn-primary"
                                    onClick={() => navigate(`/exam/${exam.id}`)}
                                    disabled={exam.status === "Coming Soon"}
                                    style={{ opacity: exam.status === "Coming Soon" ? 0.5 : 1 }}
                                >
                                    {exam.status === "Coming Soon" ? "Locked" : "Start Now"} <ArrowRight size={16} style={{ marginLeft: '5px' }} />
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </main>
        </div>
    );
};

export default ExamsPage;
