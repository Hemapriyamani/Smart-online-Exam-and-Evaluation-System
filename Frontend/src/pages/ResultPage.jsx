import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import { CheckCircle, XCircle, Award, ArrowRight } from 'lucide-react';

const ResultPage = () => {
    const { state } = useLocation();
    const navigate = useNavigate();

    // Safety check if user navigates directly
    if (!state) {
        return (
            <div style={{ padding: '2rem', color: 'white' }}>
                <h2>No Results Found</h2>
                <button className="btn btn-primary" onClick={() => navigate('/dashboard')}>Return to Dashboard</button>
            </div>
        );
    }

    const { result, examTitle } = state;
    const scoreColor = result.score >= 80 ? '#10b981' : result.score >= 50 ? '#f59e0b' : '#ef4444';

    return (
        <div style={{ minHeight: '100vh', background: 'var(--bg-dark)' }}>
            <Navbar />

            <main className="container animate-fade-in" style={{ paddingTop: '3rem', paddingBottom: '4rem', maxWidth: '800px' }}>
                <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
                    <div style={{
                        background: 'rgba(255,255,255,0.05)',
                        display: 'inline-flex',
                        padding: '1rem',
                        borderRadius: '50%',
                        marginBottom: '1rem',
                        boxShadow: `0 0 30px ${scoreColor}40`
                    }}>
                        <Award size={48} color={scoreColor} />
                    </div>
                    <h1 style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>Exam Completed!</h1>
                    <p style={{ color: 'var(--text-muted)' }}>You have successfully submitted <strong>{examTitle}</strong></p>
                </div>

                <div className="card" style={{ marginBottom: '2rem' }}>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr 1fr', gap: '2rem', textAlign: 'center' }}>
                        <div>
                            <div style={{ fontSize: '0.9rem', color: 'var(--text-muted)', marginBottom: '5px' }}>Your Score</div>
                            <div style={{ fontSize: '2.5rem', fontWeight: 700, color: scoreColor }}>{result.score}%</div>
                        </div>
                        <div>
                            <div style={{ fontSize: '0.9rem', color: 'var(--text-muted)', marginBottom: '5px' }}>Correct Answers</div>
                            <div style={{ fontSize: '2.5rem', fontWeight: 700 }}>{result.correctAnswers}<span style={{ fontSize: '1rem', color: 'var(--text-muted)' }}>/{result.totalQuestions}</span></div>
                        </div>
                        <div>
                            <div style={{ fontSize: '0.9rem', color: 'var(--text-muted)', marginBottom: '5px' }}>Status</div>
                            <div style={{ fontSize: '1.2rem', fontWeight: 600, marginTop: '10px', color: result.score >= 50 ? '#10b981' : '#ef4444' }}>
                                {result.score >= 50 ? 'Passed' : 'Needs Improvement'}
                            </div>
                        </div>
                        <div>
                            <div style={{ fontSize: '0.9rem', color: 'var(--text-muted)', marginBottom: '5px' }}>Integrity Score</div>
                            <div style={{ fontSize: '1.8rem', fontWeight: 700, marginTop: '5px', color: result.integrityScore > 90 ? '#10b981' : '#f59e0b' }}>
                                {result.integrityScore}%
                            </div>
                        </div>
                    </div>
                </div>

                <h3 style={{ marginBottom: '1.5rem' }}>Detailed Analysis</h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    {result.details.map((item, idx) => (
                        <div key={idx} className="card" style={{ padding: '1.5rem', borderColor: item.isCorrect ? 'rgba(16, 185, 129, 0.2)' : 'rgba(239, 68, 68, 0.2)' }}>
                            <div style={{ display: 'flex', gap: '15px' }}>
                                <div style={{ marginTop: '2px' }}>
                                    {item.isCorrect ? <CheckCircle color="#10b981" /> : <XCircle color="#ef4444" />}
                                </div>
                                <div>
                                    <h4 style={{ marginBottom: '10px' }}>Question {idx + 1}</h4>
                                    <p style={{ color: item.isCorrect ? '#10b981' : '#ef4444', fontWeight: 500 }}>
                                        {item.isCorrect ? 'Correct Answer' : 'Incorrect Answer'}
                                    </p>
                                    {!item.isCorrect && (
                                        <div style={{ marginTop: '10px', fontSize: '0.9rem', color: 'var(--text-muted)' }}>
                                            Review concept: <strong>Topic {idx + 1}</strong>
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                <div style={{ marginTop: '3rem', textAlign: 'center' }}>
                    <button className="btn btn-primary" onClick={() => navigate('/dashboard')}>
                        Return to Dashboard <ArrowRight size={18} style={{ marginLeft: '8px' }} />
                    </button>
                </div>
            </main>
        </div>
    );
};

export default ResultPage;
