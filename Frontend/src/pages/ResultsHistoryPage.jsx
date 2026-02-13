import React from 'react';
import Navbar from '../components/Navbar';
import { Award, CheckCircle, Calendar } from 'lucide-react';

const ResultsHistoryPage = () => {
    // Mock History Data
    const history = [
        { id: 101, exam: "Java Fundamentals", date: "Jan 20, 2024", score: 92, status: "Passed", color: "#10b981" },
        { id: 102, exam: "Algorithms 101", date: "Jan 18, 2024", score: 78, status: "Passed", color: "#10b981" },
        { id: 103, exam: "Web Security", date: "Jan 15, 2024", score: 45, status: "Failed", color: "#ef4444" },
    ];

    return (
        <div style={{ minHeight: '100vh', background: 'var(--bg-dark)' }}>
            <Navbar />

            <main className="container animate-fade-in" style={{ paddingTop: '2rem', paddingBottom: '4rem' }}>
                <header style={{ marginBottom: '2rem' }}>
                    <h1 style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>My Results</h1>
                    <p style={{ color: 'var(--text-muted)' }}>History of your past performance and grades.</p>
                </header>

                <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
                    <table style={{ width: '100%', borderCollapse: 'collapse', color: 'white' }}>
                        <thead style={{ background: 'rgba(255,255,255,0.05)', borderBottom: '1px solid var(--glass-border)' }}>
                            <tr>
                                <th style={{ padding: '1rem', textAlign: 'left' }}>Exam Name</th>
                                <th style={{ padding: '1rem', textAlign: 'left' }}>Date Taken</th>
                                <th style={{ padding: '1rem', textAlign: 'center' }}>Score</th>
                                <th style={{ padding: '1rem', textAlign: 'right' }}>Status</th>
                            </tr>
                        </thead>
                        <tbody>
                            {history.map((record) => (
                                <tr key={record.id} style={{ borderBottom: '1px solid var(--glass-border)' }}>
                                    <td style={{ padding: '1rem', fontWeight: 500 }}>{record.exam}</td>
                                    <td style={{ padding: '1rem', color: 'var(--text-muted)' }}>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                            <Calendar size={14} /> {record.date}
                                        </div>
                                    </td>
                                    <td style={{ padding: '1rem', textAlign: 'center', fontWeight: 700, fontSize: '1.1rem' }}>
                                        {record.score}%
                                    </td>
                                    <td style={{ padding: '1rem', textAlign: 'right' }}>
                                        <span style={{
                                            background: `${record.color}20`,
                                            color: record.color,
                                            padding: '4px 12px',
                                            borderRadius: '20px',
                                            fontSize: '0.85rem',
                                            fontWeight: 600
                                        }}>
                                            {record.status}
                                        </span>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </main>
        </div>
    );
};

export default ResultsHistoryPage;
