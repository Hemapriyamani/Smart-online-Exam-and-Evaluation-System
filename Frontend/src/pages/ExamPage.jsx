import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Clock, AlertTriangle, CheckCircle, Disc } from 'lucide-react';
import Navbar from '../components/Navbar';

const ExamPage = () => {
    const { id } = useParams();
    const navigate = useNavigate();

    const [exam, setExam] = useState(null);
    const [loading, setLoading] = useState(true);
    const [currentQuestion, setCurrentQuestion] = useState(0);
    const [answers, setAnswers] = useState({}); // { questionId: optionIndex }
    const [timeLeft, setTimeLeft] = useState(0);

    // Anti-Cheating State
    const [warnings, setWarnings] = useState(0);
    const [isTabActive, setIsTabActive] = useState(true);

    useEffect(() => {
        // Fetch Exam Data
        fetch(`http://localhost:5000/api/exams/${id || 1}`)
            .then(res => res.json())
            .then(data => {
                if (data.message) {
                    alert('Exam not found, loading demo exam');
                    // Fallback for demo if ID is wrong
                    return;
                }
                setExam(data);
                setTimeLeft(data.duration * 60);
                setLoading(false);
            })
            .catch(err => {
                console.error("Failed to load exam", err);
                setLoading(false);
            });
    }, [id]);

    // Timer Logic
    useEffect(() => {
        if (!timeLeft || timeLeft <= 0) return;
        const timer = setInterval(() => {
            setTimeLeft(prev => {
                if (prev <= 1) {
                    handleSubmit();
                    return 0;
                }
                return prev - 1;
            });
        }, 1000);
        return () => clearInterval(timer);
    }, [timeLeft]);

    // Anti-Cheating: Tab Switch & Fullscreen Detection
    useEffect(() => {
        const handleVisibilityChange = () => {
            if (document.hidden) {
                setIsTabActive(false);
                setWarnings(prev => prev + 1);
            } else {
                setIsTabActive(true);
            }
        };

        const handleContextMenu = (e) => e.preventDefault();
        const handleCopyPaste = (e) => {
            e.preventDefault();
            alert("Copying content is strictly prohibited!");
            setWarnings(prev => prev + 1);
        };

        document.addEventListener("visibilitychange", handleVisibilityChange);
        document.addEventListener("contextmenu", handleContextMenu);
        document.addEventListener("copy", handleCopyPaste);
        document.addEventListener("paste", handleCopyPaste);

        // Request Fullscreen on load
        const elem = document.documentElement;
        if (elem.requestFullscreen) {
            elem.requestFullscreen().catch(err => console.log("Fullscreen blocked"));
        }

        return () => {
            document.removeEventListener("visibilitychange", handleVisibilityChange);
            document.removeEventListener("contextmenu", handleContextMenu);
            document.removeEventListener("copy", handleCopyPaste);
            document.removeEventListener("paste", handleCopyPaste);
            if (document.exitFullscreen) document.exitFullscreen().catch(() => { });
        };
    }, []);

    const handleOptionSelect = (qId, optionIdx) => {
        setAnswers(prev => ({
            ...prev,
            [qId]: optionIdx
        }));
    };

    const handleSubmit = async () => {
        if (!exam) return;

        const user = JSON.parse(localStorage.getItem('user') || '{}');
        try {
            const response = await fetch(`http://localhost:5000/api/exams/${exam.id}/submit`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    answers,
                    integrityWarnings: warnings,
                    studentName: user.name,
                    studentEmail: user.email || `${user.name}@example.com`
                })
            });
            const result = await response.json();

            // Navigate to results
            navigate('/result', { state: { result, examTitle: exam.title } });
        } catch (err) {
            console.error(err);
            alert("Submission failed");
        }
    };

    const formatTime = (seconds) => {
        const m = Math.floor(seconds / 60);
        const s = seconds % 60;
        return `${m}:${s < 10 ? '0' : ''}${s}`;
    };

    if (loading) return <div style={{ color: 'white', padding: '2rem' }}>Loading Exam...</div>;
    if (!exam) return <div style={{ color: 'white', padding: '2rem' }}>Exam not available.</div>;

    const question = exam.questions[currentQuestion];

    return (
        <div style={{ minHeight: '100vh', background: 'var(--bg-dark)', color: 'white' }}>
            {/* Top Bar */}
            <div style={{
                background: 'var(--bg-card)',
                padding: '1rem 2rem',
                borderBottom: '1px solid var(--glass-border)',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                position: 'sticky',
                top: 0
            }}>
                <div>
                    <h2 style={{ fontSize: '1.2rem', margin: 0 }}>{exam.title}</h2>
                    <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Question {currentQuestion + 1} of {exam.questions.length}</span>
                </div>

                <div style={{ display: 'flex', gap: '2rem', alignItems: 'center' }}>
                    {/* Anti-Cheating Indicator */}
                    {warnings > 0 && (
                        <div style={{ color: '#ef4444', display: 'flex', alignItems: 'center', gap: '5px', fontSize: '0.9rem', fontWeight: 600 }}>
                            <AlertTriangle size={18} />
                            Warnings: {warnings}
                        </div>
                    )}

                    <div style={{
                        background: timeLeft < 300 ? 'rgba(239, 68, 68, 0.1)' : 'rgba(99, 102, 241, 0.1)',
                        color: timeLeft < 300 ? '#ef4444' : 'var(--primary)',
                        padding: '8px 16px',
                        borderRadius: '20px',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '8px',
                        fontWeight: 700
                    }}>
                        <Clock size={18} />
                        {formatTime(timeLeft)}
                    </div>
                </div>
            </div>

            {/* Main Content */}
            <div className="container" style={{ maxWidth: '800px', marginTop: '3rem' }}>
                <div className="card animate-fade-in" style={{ padding: '2.5rem' }}>
                    <h3 style={{ fontSize: '1.25rem', marginBottom: '1.5rem', lineHeight: 1.5 }}>
                        <span style={{ color: 'var(--primary)', marginRight: '10px' }}>Q{currentQuestion + 1}.</span>
                        {question.text}
                    </h3>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '2rem' }}>
                        {question.options.map((opt, idx) => {
                            const isSelected = answers[question.id] === idx;
                            return (
                                <div
                                    key={idx}
                                    onClick={() => handleOptionSelect(question.id, idx)}
                                    style={{
                                        padding: '1rem',
                                        borderRadius: 'var(--radius-md)',
                                        background: isSelected ? 'rgba(99, 102, 241, 0.2)' : 'var(--bg-input)',
                                        border: isSelected ? '1px solid var(--primary)' : '1px solid transparent',
                                        cursor: 'pointer',
                                        display: 'flex',
                                        alignItems: 'center',
                                        transition: 'all 0.2s'
                                    }}
                                >
                                    <div style={{
                                        width: '20px',
                                        height: '20px',
                                        borderRadius: '50%',
                                        border: isSelected ? '5px solid var(--primary)' : '2px solid var(--text-muted)',
                                        marginRight: '15px',
                                        background: 'transparent'
                                    }}></div>
                                    {opt}
                                </div>
                            );
                        })}
                    </div>

                    <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '2rem' }}>
                        <button
                            className="btn"
                            style={{ background: 'var(--bg-input)', color: 'white' }}
                            onClick={() => setCurrentQuestion(prev => Math.max(0, prev - 1))}
                            disabled={currentQuestion === 0}
                        >
                            Previous
                        </button>

                        {currentQuestion < exam.questions.length - 1 ? (
                            <button
                                className="btn btn-primary"
                                onClick={() => setCurrentQuestion(prev => prev + 1)}
                            >
                                Next Question
                            </button>
                        ) : (
                            <button
                                className="btn"
                                style={{ background: '#10b981', color: 'white' }}
                                onClick={handleSubmit}
                            >
                                Submit Exam
                            </button>
                        )}
                    </div>
                </div>
            </div>

            {/* Anti Sheating Warning Modal */}
            {!isTabActive && (
                <div style={{
                    position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.9)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 999
                }}>
                    <div style={{ textAlign: 'center', color: '#ef4444' }}>
                        <AlertTriangle size={64} style={{ marginBottom: '1rem' }} />
                        <h2>Focus Lost!</h2>
                        <p>Returning to another tab is a violation.</p>
                        <button className="btn btn-primary" onClick={() => setIsTabActive(true)} style={{ marginTop: '1rem' }}>Return to Exam</button>
                    </div>
                </div>
            )}
        </div>
    );
};

export default ExamPage;
