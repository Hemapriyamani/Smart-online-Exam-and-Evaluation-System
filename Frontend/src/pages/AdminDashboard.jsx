import React, { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import { Users, BookOpen, Activity, Shield, Trash2, UserPlus, Settings, Save, Plus, Download } from 'lucide-react';

const AdminDashboard = () => {
    const [activeTab, setActiveTab] = useState('overview'); // overview, users, exams, results
    const [stats, setStats] = useState(null);
    const [users, setUsers] = useState([]);
    const [exams, setExams] = useState([]);
    const [results, setResults] = useState([]);
    const [loading, setLoading] = useState(true);

    // Create Exam State
    const [showCreateForm, setShowCreateForm] = useState(false);
    const [newExam, setNewExam] = useState({ title: '', duration: 30, questions: [] });
    const [currentQuestion, setCurrentQuestion] = useState({ text: '', options: ['', '', '', ''], correct: 0 });

    // Add missing state for User Management
    const [showAddUser, setShowAddUser] = useState(false);
    const [newUser, setNewUser] = useState({ name: '', email: '', role: 'student' });

    useEffect(() => {
        setLoading(false);
        // Mock Admin Stats
        setStats({
            totalUsers: 156,
            activeExams: 8,
            totalSubmissions: 342,
            systemHealth: "100%"
        });

        // Mock Users Data
        setUsers([
            { id: 1, name: "John Doe", email: "john@uni.edu", role: "instructor", status: "Active" },
            { id: 2, name: "Jane Smith", email: "jane@uni.edu", role: "student", status: "Active" },
            { id: 3, name: "Admin User", email: "admin@uni.edu", role: "admin", status: "Active" },
            { id: 4, name: "Bob Wilson", email: "bob@uni.edu", role: "student", status: "Suspended" },
        ]);

        // Fetch Real Data for Exams & Results
        fetch('http://localhost:5000/api/exams/all')
            .then(res => res.json())
            .then(data => setExams(data || []))
            .catch(err => console.error(err));

        fetch('http://localhost:5000/api/exams/results/all')
            .then(res => res.json())
            .then(data => setResults(data || []))
            .catch(err => console.error(err));
    }, [activeTab]); // Refetch when tab changes to keep fresh

    // --- Actions ---
    const handleDeleteUser = (id) => {
        if (window.confirm("Are you sure you want to remove this user?")) {
            setUsers(users.filter(u => u.id !== id));
        }
    };

    // Reused Exam Logic
    const handleAddQuestion = () => {
        setNewExam(prev => ({ ...prev, questions: [...prev.questions, currentQuestion] }));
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
                alert('Exam Created via Admin Console!');
                setNewExam({ title: '', duration: 30, questions: [] });
                setShowCreateForm(false);
                // Refresh
                const res = await fetch('http://localhost:5000/api/exams/all');
                setExams(await res.json());
            }
        } catch (err) {
            alert('Error creating exam');
        }
    };

    // Reused CSV Logic
    const downloadCSV = () => {
        const headers = ["Student Name", "Exam Title", "Score", "Integrity Score", "Status", "Date"];
        const csvRows = [
            headers.join(','),
            ...results.map(row => [row.studentName, row.examTitle, row.score, row.integrityScore, row.status, row.dateTaken].join(','))
        ];
        const blob = new Blob([csvRows.join('\n')], { type: 'text/csv' });
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'admin_report.csv';
        a.click();
    };


    if (loading) return <div style={{ color: 'white', padding: '2rem' }}>Loading Admin Panel...</div>;

    const handleAddUser = () => {
        if (!newUser.name || !newUser.email) return alert('Fill all fields');
        setUsers([...users, { id: Date.now(), ...newUser, status: 'Active' }]);
        setNewUser({ name: '', email: '', role: 'student' });
        setShowAddUser(false);
        alert('User added successfully!');
    };

    return (
        <div style={{ minHeight: '100vh', background: 'var(--bg-dark)' }}>
            {/* ... Navbar (kept implicit by React structure) */}
            <Navbar />

            <main className="container animate-fade-in" style={{ paddingTop: '2rem', paddingBottom: '4rem' }}>
                {/* ... Header & Tabs (kept implicit) */}
                <header style={{ marginBottom: '2rem', display: 'flex', gap: '15px', alignItems: 'center' }}>
                    <div style={{ background: 'var(--primary)', padding: '10px', borderRadius: '10px' }}>
                        <Shield size={32} color="white" />
                    </div>
                    <div>
                        <h1 style={{ fontSize: '2rem', margin: 0 }}>Administrator Control</h1>
                        <p style={{ color: 'var(--text-muted)' }}>Full system access and user management.</p>
                    </div>
                </header>

                <div style={{ display: 'flex', gap: '1rem', marginBottom: '2rem', borderBottom: '1px solid var(--glass-border)', paddingBottom: '10px' }}>
                    {['overview', 'users', 'exams', 'results'].map(tab => (
                        <button
                            key={tab}
                            onClick={() => setActiveTab(tab)}
                            style={{
                                background: 'transparent', border: 'none',
                                color: activeTab === tab ? 'var(--primary)' : 'var(--text-muted)',
                                fontWeight: activeTab === tab ? 600 : 400,
                                borderBottom: activeTab === tab ? '2px solid var(--primary)' : 'none',
                                paddingBottom: '5px', cursor: 'pointer', textTransform: 'capitalize', fontSize: '1.1rem'
                            }}
                        >
                            {tab}
                        </button>
                    ))}
                </div>

                {activeTab === 'overview' && stats && (
                    <div className="animate-fade-in">
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1.5rem', marginBottom: '3rem' }}>
                            <MetricCard title="Registered Users" value={stats.totalUsers} icon={<Users color="#6366f1" />} />
                            <MetricCard title="Active Exams" value={stats.activeExams} icon={<BookOpen color="#f472b6" />} />
                            <MetricCard title="Total Submissions" value={stats.totalSubmissions} icon={<Activity color="#10b981" />} />
                            <MetricCard title="System Health" value={stats.systemHealth} icon={<Settings color="#94a3b8" />} />
                        </div>
                    </div>
                )}

                {activeTab === 'users' && (
                    <div className="animate-fade-in">
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                            <h3>User Management</h3>
                            <button className="btn btn-primary" onClick={() => setShowAddUser(!showAddUser)}>
                                <UserPlus size={18} style={{ marginRight: '8px' }} /> {showAddUser ? 'Cancel' : 'Add User'}
                            </button>
                        </div>

                        {showAddUser && (
                            <div className="card" style={{ padding: '2rem', marginBottom: '2rem', border: '1px solid var(--primary)' }}>
                                <h4 style={{ marginBottom: '1rem' }}>Add New User</h4>
                                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr auto', gap: '1rem', alignItems: 'end' }}>
                                    <input className="input-field" placeholder="Full Name" value={newUser.name} onChange={e => setNewUser({ ...newUser, name: e.target.value })} />
                                    <input className="input-field" placeholder="Email" value={newUser.email} onChange={e => setNewUser({ ...newUser, email: e.target.value })} />
                                    <select className="input-field" value={newUser.role} onChange={e => setNewUser({ ...newUser, role: e.target.value })}>
                                        <option value="student">Student</option>
                                        <option value="instructor">Instructor</option>
                                        <option value="admin">Admin</option>
                                    </select>
                                    <button className="btn btn-primary" onClick={handleAddUser}><Save size={18} /> Save</button>
                                </div>
                            </div>
                        )}
                        <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
                            <table style={{ width: '100%', borderCollapse: 'collapse', color: 'white' }}>
                                <thead style={{ background: 'rgba(255,255,255,0.05)', borderBottom: '1px solid var(--glass-border)' }}>
                                    <tr>
                                        <th style={{ padding: '1rem', textAlign: 'left' }}>User</th>
                                        <th style={{ padding: '1rem', textAlign: 'left' }}>Role</th>
                                        <th style={{ padding: '1rem', textAlign: 'left' }}>Email</th>
                                        <th style={{ padding: '1rem', textAlign: 'left' }}>Status</th>
                                        <th style={{ padding: '1rem', textAlign: 'right' }}>Action</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {users.map(u => (
                                        <tr key={u.id} style={{ borderBottom: '1px solid var(--glass-border)' }}>
                                            <td style={{ padding: '1rem', fontWeight: 500 }}>{u.name}</td>
                                            <td style={{ padding: '1rem', textTransform: 'capitalize' }}>
                                                <span style={{
                                                    padding: '2px 8px', borderRadius: '10px', fontSize: '0.8rem',
                                                    background: u.role === 'admin' ? '#ef444440' : u.role === 'instructor' ? '#6366f140' : '#10b98140',
                                                    color: u.role === 'admin' ? '#ef4444' : u.role === 'instructor' ? '#6366f1' : '#10b981'
                                                }}>{u.role}</span>
                                            </td>
                                            <td style={{ padding: '1rem', color: 'var(--text-muted)' }}>{u.email}</td>
                                            <td style={{ padding: '1rem' }}>{u.status}</td>
                                            <td style={{ padding: '1rem', textAlign: 'right' }}>
                                                <button onClick={() => handleDeleteUser(u.id)} style={{ background: 'transparent', border: 'none', cursor: 'pointer', color: '#ef4444' }}>
                                                    <Trash2 size={18} />
                                                </button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                )}

                {/* --- EXAMS TAB (Reused) --- */}
                {activeTab === 'exams' && (
                    <div className="animate-fade-in">
                        {/* List exams or Show Form - Keeping simple list for Admin view */}
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                            <h3>System Exams</h3>
                            <button className="btn btn-primary" onClick={() => setShowCreateForm(!showCreateForm)}>
                                {showCreateForm ? 'Cancel Creation' : 'Create System Exam'}
                            </button>
                        </div>

                        {showCreateForm ? (
                            <div className="card" style={{ padding: '2rem', marginBottom: '2rem', border: '1px solid var(--primary)' }}>
                                <h4 style={{ marginBottom: '1rem' }}>New Exam Form</h4>
                                {/* Minimal reuse of inputs for brevity */}
                                <input className="input-field" style={{ marginBottom: '10px' }} placeholder="Title" value={newExam.title} onChange={e => setNewExam({ ...newExam, title: e.target.value })} />
                                <input className="input-field" style={{ marginBottom: '10px' }} type="number" placeholder="Duration" value={newExam.duration} onChange={e => setNewExam({ ...newExam, duration: parseInt(e.target.value) })} />
                                <button className="btn btn-primary" onClick={handleCreateExam}>Publish Now</button>
                            </div>
                        ) : null}

                        <div style={{ display: 'grid', gap: '1rem' }}>
                            {exams.map(exam => (
                                <div key={exam.id} className="card" style={{ padding: '1rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                    <span style={{ fontWeight: 600 }}>{exam.title}</span>
                                    <span style={{ color: 'var(--text-muted)' }}>ID: {exam.id}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {/* --- RESULTS TAB (Reused) --- */}
                {activeTab === 'results' && (
                    <div className="animate-fade-in">
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                            <h3>Global Results Log</h3>
                            <button className="btn btn-primary" onClick={downloadCSV}><Download size={18} /> Export Data</button>
                        </div>
                        <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
                            <table style={{ width: '100%', borderCollapse: 'collapse', color: 'white' }}>
                                <thead style={{ background: 'rgba(255,255,255,0.05)', borderBottom: '1px solid var(--glass-border)' }}>
                                    <tr>
                                        <th style={{ padding: '1rem', textAlign: 'left' }}>Student</th>
                                        <th style={{ padding: '1rem', textAlign: 'left' }}>Exam</th>
                                        <th style={{ padding: '1rem', textAlign: 'center' }}>Score</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {results.map((res) => (
                                        <tr key={res.id} style={{ borderBottom: '1px solid var(--glass-border)' }}>
                                            <td style={{ padding: '1rem' }}>{res.studentName}</td>
                                            <td style={{ padding: '1rem' }}>{res.examTitle}</td>
                                            <td style={{ padding: '1rem', textAlign: 'center' }}>{res.score}%</td>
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

export default AdminDashboard;
