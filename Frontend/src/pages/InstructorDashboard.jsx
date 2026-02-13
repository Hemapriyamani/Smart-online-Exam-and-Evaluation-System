import React, { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import { Users, BookOpen, TrendingDown, Activity, Plus, Save, Download } from 'lucide-react';

const InstructorDashboard = () => {
    const [activeTab, setActiveTab] = useState('overview'); // overview, exams, results
    const [stats, setStats] = useState(null);
    const [results, setResults] = useState([]);
    const [exams, setExams] = useState([]); // Store list of exams
    const [loading, setLoading] = useState(true);
    const [showCreateForm, setShowCreateForm] = useState(false); // Toggle for Exam Tab

    // Create Exam State
    const [newExam, setNewExam] = useState({ title: '', duration: 30, questions: [] });
    const [currentQuestion, setCurrentQuestion] = useState({ text: '', options: ['', '', '', ''], correct: 0 });

    useEffect(() => {
        setLoading(false);
        // Stats Mocks (Keep existing)
        setStats({
            totalStudents: 142,
            averageClassScore: 76,
            examsCreated: 4,
            weakAreas: [
                { topic: "Graph Theory", avgScore: 45, severity: "High" },
                { topic: "Dynamic Programming", avgScore: 58, severity: "Medium" }
            ],
            examPerformance: [
                { examName: "Adv Data Structures", participants: 42, passRate: 85 }
            ]
        });

        // Fetch Results
        fetch('http://localhost:5000/api/exams/results/all')
            .then(res => res.json())
            .then(data => setResults(data || []))
            .catch(err => console.error("Failed to fetch results", err));

        // Fetch Exams
        fetch('http://localhost:5000/api/exams/all')
            .then(res => res.json())
            .then(data => setExams(data || []))
            .catch(err => console.error("Failed to fetch exams", err));
    }, []);

    const handleAddQuestion = () => {
        setNewExam(prev => ({
            ...prev,
            questions: [...prev.questions, currentQuestion]
        }));
        setCurrentQuestion({ text: '', options: ['', '', '', ''], correct: 0 });
    };

    const handleCreateExam = async () => {
        try {
            const response = await fetch('http://localhost:5000/api/exams/create', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(newExam)
            });
            if (response.ok) {
                alert('Exam Created Successfully!');
                setNewExam({ title: '', duration: 30, questions: [] });
                setShowCreateForm(false);
                // Refresh exams
                fetch('http://localhost:5000/api/exams/all')
                    .then(res => res.json())
                    .then(data => setExams(data || []));
            }
        } catch (err) {
            alert('Failed to create exam');
        }
    };

    const downloadCSV = () => {
        const headers = ["Student Name", "Exam Title", "Score", "Integrity Score", "Status", "Date"];
        const csvRows = [
            headers.join(','),
            ...results.map(row => [
                row.studentName,
                row.examTitle,
                row.score,
                row.integrityScore,
                row.status,
                row.dateTaken
            ].join(','))
        ];

        const blob = new Blob([csvRows.join('\n')], { type: 'text/csv' });
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'student_results.csv';
        a.click();
    };

    if (loading) return <div style={{ color: 'white', padding: '2rem' }}>Loading...</div>;

    return (
        <div style={{ minHeight: '100vh', background: 'var(--bg-dark)' }}>
            <Navbar />

            <main className="container animate-fade-in" style={{ paddingTop: '2rem', paddingBottom: '4rem' }}>
                <header style={{ marginBottom: '2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div>
                        <h1 style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>Instructor Dashboard</h1>
                        <p style={{ color: 'var(--text-muted)' }}>Manage exams and view student performance.</p>
                    </div>
                </header>

                {/* Tabs */}
                <div style={{ display: 'flex', gap: '1rem', marginBottom: '2rem', borderBottom: '1px solid var(--glass-border)', paddingBottom: '10px' }}>
                    {['overview', 'exams', 'results'].map(tab => (
                        <button
                            key={tab}
                            onClick={() => setActiveTab(tab)}
                            style={{
                                background: 'transparent',
                                border: 'none',
                                color: activeTab === tab ? 'var(--primary)' : 'var(--text-muted)',
                                fontWeight: activeTab === tab ? 600 : 400,
                                borderBottom: activeTab === tab ? '2px solid var(--primary)' : 'none',
                                paddingBottom: '5px',
                                cursor: 'pointer',
                                textTransform: 'capitalize',
                                fontSize: '1.1rem'
                            }}
                        >
                            {tab}
                        </button>
                    ))}
                </div>

                {activeTab === 'overview' && stats && (
                    <div className="animate-fade-in">
                        {/* Metrics & Weak Areas (Keep existing code) */}
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1.5rem', marginBottom: '3rem' }}>
                            <MetricCard title="Total Students" value={stats.totalStudents} icon={<Users color="#6366f1" />} />
                            <MetricCard title="Avg Class Score" value={`${stats.averageClassScore}%`} icon={<Activity color="#10b981" />} />
                            <MetricCard title="Exams Active" value={exams.length} icon={<BookOpen color="#f472b6" />} />
                            <MetricCard title="Critical Topics" value={stats.weakAreas.length} icon={<TrendingDown color="#ef4444" />} />
                        </div>
                        {/* Weak Areas Panel */}
                        <section>
                            <h3 style={{ marginBottom: '1rem' }}>Identified Weak Areas</h3>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                                {stats.weakAreas.map((area, idx) => (
                                    <div key={idx} className="card" style={{ padding: '1rem', borderLeft: '4px solid #ef4444' }}>
                                        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                                            <h4 style={{ margin: 0 }}>{area.topic}</h4>
                                            <span style={{ fontWeight: 700 }}>Avg: {area.avgScore}%</span>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </section>
                    </div>
                )}

                {activeTab === 'exams' && (
                    <div className="animate-fade-in">
                        {!showCreateForm ? (
                            <div>
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                                    <h3>My Exams</h3>
                                    <button className="btn btn-primary" onClick={() => setShowCreateForm(true)}>
                                        <Plus size={18} style={{ marginRight: '8px' }} /> Create New Exam
                                    </button>
                                </div>
                                <div style={{ display: 'grid', gap: '1rem' }}>
                                    {exams.map(exam => (
                                        <div key={exam.id} className="card" style={{ padding: '1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                            <div>
                                                <h4 style={{ margin: 0, fontSize: '1.1rem' }}>{exam.title}</h4>
                                                <span style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>{exam.duration} mins • {exam.questions ? exam.questions.length : 0} questions</span>
                                            </div>
                                            <div style={{ padding: '4px 12px', background: 'rgba(16, 185, 129, 0.1)', color: '#10b981', borderRadius: '20px', fontSize: '0.85rem' }}>
                                                Active
                                            </div>
                                        </div>
                                    ))}
                                    {exams.length === 0 && <div style={{ color: 'var(--text-muted)', textAlign: 'center', padding: '2rem' }}>No exams created yet.</div>}
                                </div>
                            </div>
                        ) : (
                            <div className="card animate-fade-in" style={{ padding: '2rem' }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1.5rem' }}>
                                    <h3 style={{ margin: 0 }}>Create New Exam</h3>
                                    <button className="btn" onClick={() => setShowCreateForm(false)} style={{ color: 'var(--text-muted)', background: 'transparent' }}>Cancel</button>
                                </div>
                                {/* ... Create Form Inputs (Same as before) ... */}
                                <div className="input-group">
                                    <label className="input-label">Exam Title</label>
                                    <input
                                        className="input-field"
                                        value={newExam.title}
                                        onChange={e => setNewExam({ ...newExam, title: e.target.value })}
                                        placeholder="e.g. Midterm Physics"
                                    />
                                </div>
                                <div className="input-group">
                                    <label className="input-label">Duration (minutes)</label>
                                    <input
                                        className="input-field"
                                        type="number"
                                        value={newExam.duration}
                                        onChange={e => setNewExam({ ...newExam, duration: parseInt(e.target.value) })}
                                    />
                                </div>

                                <div style={{ margin: '2rem 0', padding: '1.5rem', background: 'var(--bg-input)', borderRadius: 'var(--radius-md)' }}>
                                    <h4 style={{ marginBottom: '1rem' }}>Add Question ({newExam.questions.length} Added)</h4>
                                    <input
                                        className="input-field"
                                        style={{ marginBottom: '1rem' }}
                                        placeholder="Question Text"
                                        value={currentQuestion.text}
                                        onChange={e => setCurrentQuestion({ ...currentQuestion, text: e.target.value })}
                                    />
                                    {currentQuestion.options.map((opt, idx) => (
                                        <div key={idx} style={{ display: 'flex', gap: '10px', marginBottom: '10px' }}>
                                            <input
                                                type="radio"
                                                name="correctEntry"
                                                checked={currentQuestion.correct === idx}
                                                onChange={() => setCurrentQuestion({ ...currentQuestion, correct: idx })}
                                            />
                                            <input
                                                className="input-field"
                                                placeholder={`Option ${idx + 1}`}
                                                value={opt}
                                                onChange={e => {
                                                    const newOpts = [...currentQuestion.options];
                                                    newOpts[idx] = e.target.value;
                                                    setCurrentQuestion({ ...currentQuestion, options: newOpts });
                                                }}
                                            />
                                        </div>
                                    ))}
                                    <button className="btn btn-primary" onClick={handleAddQuestion} style={{ marginTop: '1rem' }}>
                                        <Plus size={18} /> Add Question
                                    </button>
                                </div>

                                <button className="btn" style={{ background: '#10b981', color: 'white' }} onClick={handleCreateExam}>
                                    <Save size={18} style={{ marginRight: '8px' }} /> Publish Exam
                                </button>
                            </div>
                        )}
                    </div>
                )}

                {activeTab === 'results' && (
                    <div className="animate-fade-in">
                        {/* ... Results Table (Same as before) ... */}
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                            <h3>Student Results</h3>
                            <button className="btn btn-primary" onClick={downloadCSV}>
                                <Download size={18} style={{ marginRight: '8px' }} /> Download CSV
                            </button>
                        </div>

                        <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
                            <table style={{ width: '100%', borderCollapse: 'collapse', color: 'white' }}>
                                <thead style={{ background: 'rgba(255,255,255,0.05)', borderBottom: '1px solid var(--glass-border)' }}>
                                    <tr>
                                        <th style={{ padding: '1rem', textAlign: 'left' }}>Student</th>
                                        <th style={{ padding: '1rem', textAlign: 'left' }}>Exam</th>
                                        <th style={{ padding: '1rem', textAlign: 'center' }}>Score</th>
                                        <th style={{ padding: '1rem', textAlign: 'center' }}>Integrity</th>
                                        <th style={{ padding: '1rem', textAlign: 'right' }}>Date</th>
                                        <th style={{ padding: '1rem', textAlign: 'right' }}>Action</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {results.length === 0 ? (
                                        <tr><td colSpan="6" style={{ padding: '2rem', textAlign: 'center', color: 'var(--text-muted)' }}>No results found yet.</td></tr>
                                    ) : results.map((res) => (
                                        <tr key={res.id} style={{ borderBottom: '1px solid var(--glass-border)' }}>
                                            <td style={{ padding: '1rem' }}>{res.studentName}</td>
                                            <td style={{ padding: '1rem' }}>{res.examTitle}</td>
                                            <td style={{ padding: '1rem', textAlign: 'center', color: res.score >= 50 ? '#10b981' : '#ef4444', fontWeight: 700 }}>{res.score}%</td>
                                            <td style={{ padding: '1rem', textAlign: 'center' }}>{res.integrityScore}%</td>
                                            <td style={{ padding: '1rem', textAlign: 'right' }}>{new Date(res.dateTaken).toLocaleDateString()}</td>
                                            <td style={{ padding: '1rem', textAlign: 'right' }}>
                                                {res.notificationSent ? (
                                                    <span style={{ color: '#10b981', fontSize: '0.8rem' }}>Sent</span>
                                                ) : (
                                                    <button
                                                        className="btn"
                                                        style={{ padding: '4px 8px', fontSize: '0.8rem', background: 'var(--primary)', color: 'white' }}
                                                        onClick={() => {
                                                            fetch(`http://localhost:5000/api/exams/results/notify/${res.id}`, { method: 'POST' })
                                                                .then(() => {
                                                                    alert(`Result sent to ${res.studentName}`);
                                                                    res.notificationSent = true;
                                                                });
                                                        }}
                                                    >
                                                        Send Result
                                                    </button>
                                                )}
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                )}
            </main>
        </div>
    );
};

const MetricCard = ({ title, value, icon }) => (
    <div className="card" style={{ padding: '1.5rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px' }}>
            <span style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>{title}</span>
            {icon}
        </div>
        <div style={{ fontSize: '2rem', fontWeight: 700 }}>{value}</div>
    </div>
);

export default InstructorDashboard;
