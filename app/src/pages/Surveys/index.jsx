import React, { useState } from 'react';
import { Plus, BarChart3, ClipboardList, Clock, Users, CheckCircle, PieChart, TrendingUp, Calendar, ChevronRight } from 'lucide-react';
import Card, { StatCard } from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import Badge from '../../components/ui/Badge';
import Modal from '../../components/ui/Modal';
import Input, { Textarea } from '../../components/ui/Input';
import { useToast } from '../../context/ToastContext';

const surveys = [
    { id: 1, title: 'Employee Engagement Survey Q1 2026', desc: 'Help us understand how we can improve your workplace experience', status: 'active', responses: 87, total: 150, due: 'Feb 20, 2026', questions: 12, created: '2026-02-01' },
    { id: 2, title: 'Remote Work Satisfaction', desc: 'Share your feedback on our hybrid work model', status: 'active', responses: 45, total: 150, due: 'Feb 28, 2026', questions: 8, created: '2026-02-05' },
    { id: 3, title: 'Annual Benefits Feedback', desc: 'Rate the current benefits and suggest improvements', status: 'closed', responses: 132, total: 150, due: 'Jan 31, 2026', questions: 15, created: '2026-01-10' },
    { id: 4, title: 'Office Amenities Survey', desc: 'Help us improve office facilities and amenities', status: 'draft', responses: 0, total: 0, due: null, questions: 6, created: '2026-02-10' },
];

export default function Surveys() {
    const [tab, setTab] = useState('all');
    const [showCreate, setShowCreate] = useState(false);
    const [selected, setSelected] = useState(null);
    const { toast } = useToast();

    const tabs = [
        { key: 'all', label: 'All Surveys' },
        { key: 'active', label: 'Active', count: surveys.filter(s => s.status === 'active').length },
        { key: 'closed', label: 'Closed' },
        { key: 'draft', label: 'Drafts' },
    ];

    const filtered = surveys.filter(s => tab === 'all' || s.status === tab);
    const statusColor = { active: 'success', closed: 'default', draft: 'warning' };

    return (
        <div className="p-6 md:p-8 space-y-8 animate-fade-in">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div>
                    <h1 className="text-2xl font-bold tracking-tight" style={{ color: 'var(--color-text-primary)' }}>Surveys</h1>
                    <p className="text-sm mt-1" style={{ color: 'var(--color-text-secondary)' }}>Gather actionable feedback from your team securely.</p>
                </div>
                <Button onClick={() => setShowCreate(true)} className="gap-2 shadow-lg shadow-accent/20">
                    <Plus className="w-4 h-4" /> Create Survey
                </Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
                <StatCard title="Active Surveys" value={surveys.filter(s => s.status === 'active').length} icon={ClipboardList} accentColor="var(--color-accent)" />
                <StatCard title="Completion Rate" value="78%" change="+5%" icon={PieChart} accentColor="var(--color-success)" />
                <StatCard title="Total Responses" value="543" icon={Users} accentColor="var(--color-purple)" />
                <StatCard title="Avg Time to Complete" value="4m 20s" icon={Clock} accentColor="var(--color-warning)" />
            </div>

            <div className="flex gap-1 border-b border-[var(--color-border)] mb-6">
                {tabs.map(t => (
                    <button
                        key={t.key}
                        onClick={() => setTab(t.key)}
                        className={`px-4 py-2 text-sm font-medium border-b-2 transition-colors ${tab === t.key ? 'border-[var(--color-accent)] text-[var(--color-accent)]' : 'border-transparent text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)]'}`}
                    >
                        {t.label} {t.count !== undefined && <span className="ml-1 text-xs px-1.5 py-0.5 rounded-full bg-[var(--color-inset)]">{t.count}</span>}
                    </button>
                ))}
            </div>

            <div className="space-y-4">
                {filtered.map(s => (
                    <div
                        key={s.id}
                        onClick={() => setSelected(s)}
                        className="group relative overflow-hidden rounded-xl border p-6 transition-all hover:shadow-md hover:-translate-y-0.5 cursor-pointer bg-[var(--color-surface)]"
                        style={{ borderColor: 'var(--color-border)' }}
                    >
                        <div className="flex flex-col md:flex-row md:items-center gap-6">
                            <div className="flex-1 min-w-0 space-y-2">
                                <div className="flex items-center gap-2">
                                    <Badge variant={statusColor[s.status]}>{s.status}</Badge>
                                    <span className="text-xs text-[var(--color-text-muted)] flex items-center gap-1"><Calendar className="w-3 h-3" /> Due {s.due || 'N/A'}</span>
                                </div>
                                <h3 className="text-lg font-bold group-hover:text-[var(--color-accent)] transition-colors" style={{ color: 'var(--color-text-primary)' }}>{s.title}</h3>
                                <p className="text-sm line-clamp-1" style={{ color: 'var(--color-text-secondary)' }}>{s.desc}</p>
                            </div>

                            {s.status !== 'draft' && (
                                <div className="w-full md:w-64 shrink-0 space-y-2">
                                    <div className="flex justify-between text-xs font-medium">
                                        <span style={{ color: 'var(--color-text-secondary)' }}>{s.responses} / {s.total} Responded</span>
                                        <span style={{ color: 'var(--color-text-primary)' }}>{Math.round((s.responses / s.total) * 100)}%</span>
                                    </div>
                                    <div className="h-2 w-full bg-[var(--color-inset)] rounded-full overflow-hidden">
                                        <div
                                            className="h-full rounded-full transition-all duration-1000 ease-out"
                                            style={{ width: `${(s.responses / s.total) * 100}%`, backgroundColor: 'var(--color-accent)' }}
                                        />
                                    </div>
                                </div>
                            )}

                            <div className="hidden md:flex items-center justify-center w-8 h-8 rounded-full bg-[var(--color-inset)] group-hover:bg-[var(--color-accent-subtle)] transition-colors">
                                <ChevronRight className="w-4 h-4 text-[var(--color-text-muted)] group-hover:text-[var(--color-accent)]" />
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            <Modal isOpen={!!selected} onClose={() => setSelected(null)} title={selected?.title || ''} size="lg">
                {selected && (
                    <div className="space-y-6">
                        <div className="flex items-center justify-between pb-4 border-b border-[var(--color-border)]">
                            <Badge variant={statusColor[selected.status]}>{selected.status}</Badge>
                            <span className="text-sm text-[var(--color-text-muted)]">Created on {selected.created}</span>
                        </div>

                        <p className="text-base" style={{ color: 'var(--color-text-primary)' }}>{selected.desc}</p>

                        {selected.status === 'active' && (
                            <div className="space-y-6 pt-4">
                                <h3 className="text-lg font-bold" style={{ color: 'var(--color-text-primary)' }}>Questions ({selected.questions})</h3>
                                {['How satisfied are you with your current role?', 'Rate your work-life balance (1-10)', 'Would you recommend iNexus to a friend?'].map((q, i) => (
                                    <div key={i} className="p-4 rounded-xl border bg-[var(--color-inset)]" style={{ borderColor: 'var(--color-border)' }}>
                                        <p className="font-medium mb-3" style={{ color: 'var(--color-text-primary)' }}>{i + 1}. {q}</p>
                                        <div className="flex gap-2">
                                            {[1, 2, 3, 4, 5].map(n => (
                                                <button key={n} className="w-8 h-8 rounded-lg border text-sm font-medium hover:bg-[var(--color-accent)] hover:text-white hover:border-[var(--color-accent)] transition-colors" style={{ borderColor: 'var(--color-border)', color: 'var(--color-text-secondary)' }}>{n}</button>
                                            ))}
                                        </div>
                                    </div>
                                ))}
                                <div className="pt-4 flex justify-end gap-3 border-t border-[var(--color-border)]">
                                    <Button variant="outline" onClick={() => setSelected(null)}>Cancel</Button>
                                    <Button onClick={() => { toast.success('Response submitted!'); setSelected(null); }}>Submit Response</Button>
                                </div>
                            </div>
                        )}
                    </div>
                )}
            </Modal>

            <Modal isOpen={showCreate} onClose={() => setShowCreate(false)} title="Create New Survey" size="xl">
                <div className="space-y-4">
                    <Input label="Survey Title" placeholder="e.g. Q1 Employee Satisfaction" required />
                    <Textarea label="Description" placeholder="Briefly describe the purpose of this survey..." rows={3} required />
                    <div className="grid grid-cols-2 gap-4">
                        <Input label="Start Date" type="date" required />
                        <Input label="End Date" type="date" required />
                    </div>
                    <div className="flex justify-end gap-3 pt-4 border-t border-[var(--color-border)]">
                        <Button variant="ghost" onClick={() => setShowCreate(false)}>Cancel</Button>
                        <Button onClick={() => { toast.success('Survey drafted!'); setShowCreate(false); }}>Save Draft</Button>
                    </div>
                </div>
            </Modal>
        </div>
    );
}
