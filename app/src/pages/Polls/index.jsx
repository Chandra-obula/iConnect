import React, { useState } from 'react';
import { Plus, Vote, CheckCircle2, ChevronRight, BarChart3, TrendingUp } from 'lucide-react';
import Card, { StatCard } from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import Badge from '../../components/ui/Badge';
import Modal from '../../components/ui/Modal';
import Input from '../../components/ui/Input';
import { useToast } from '../../context/ToastContext';

const pollsData = [
    { id: 1, question: 'Preferred day for team outing?', status: 'active', options: [{ label: 'Friday', votes: 32 }, { label: 'Saturday', votes: 40 }], totalVotes: 72, created: '2026-02-10' },
    { id: 2, question: 'Best time for standup?', status: 'active', options: [{ label: '9:00 AM', votes: 25 }, { label: '10:00 AM', votes: 45 }, { label: '11:00 AM', votes: 10 }], totalVotes: 80, created: '2026-02-08' },
    { id: 3, question: 'Preferred lunch caterer?', status: 'closed', options: [{ label: 'FreshBowl', votes: 55 }, { label: 'TastyBites', votes: 30 }, { label: 'HomePlate', votes: 15 }], totalVotes: 100, created: '2026-02-01' },
    { id: 4, question: 'Should we have casual Fridays?', status: 'active', options: [{ label: 'Yes', votes: 88 }, { label: 'No', votes: 12 }], totalVotes: 100, created: '2026-02-12' },
];

export default function Polls() {
    const [polls, setPolls] = useState(pollsData);
    const [voted, setVoted] = useState({});
    const [showCreate, setShowCreate] = useState(false);
    const { toast } = useToast();

    const handleVote = (pollId, optIdx) => {
        if (voted[pollId] !== undefined) return;
        setVoted(prev => ({ ...prev, [pollId]: optIdx }));
        setPolls(prev => prev.map(p => p.id === pollId ? { ...p, totalVotes: p.totalVotes + 1, options: p.options.map((o, i) => i === optIdx ? { ...o, votes: o.votes + 1 } : o) } : p));
        toast.success('Vote submitted!');
    };

    return (
        <div className="p-6 md:p-8 space-y-8 animate-fade-in">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div>
                    <h1 className="text-2xl font-bold tracking-tight" style={{ color: 'var(--color-text-primary)' }}>Quick Polls</h1>
                    <p className="text-sm mt-1" style={{ color: 'var(--color-text-secondary)' }}>Express your opinion on team decisions instantly.</p>
                </div>
                <Button onClick={() => setShowCreate(true)} className="gap-2 shadow-lg shadow-accent/20">
                    <Plus className="w-4 h-4" /> Create Poll
                </Button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {polls.map(poll => {
                    const hasVoted = voted[poll.id] !== undefined;
                    const showResults = hasVoted || poll.status === 'closed';
                    const maxVotes = Math.max(...poll.options.map(o => o.votes));

                    return (
                        <Card key={poll.id} className={`flex flex-col h-full bg-[var(--color-surface)] border-[var(--color-border)] hover:border-[var(--color-accent-subtle)] transition-colors group`}>
                            <div className="flex items-center justify-between mb-4">
                                <Badge variant={poll.status === 'active' ? 'success' : 'default'}>{poll.status}</Badge>
                                <div className="flex items-center text-xs text-[var(--color-text-muted)] gap-1">
                                    <Vote className="w-3.5 h-3.5" /> {poll.totalVotes}
                                </div>
                            </div>

                            <h3 className="text-lg font-bold mb-4 line-clamp-2 min-h-[3.5rem] group-hover:text-[var(--color-accent)] transition-colors" style={{ color: 'var(--color-text-primary)' }}>
                                {poll.question}
                            </h3>

                            <div className="space-y-3 flex-1">
                                {poll.options.map((opt, idx) => {
                                    const pct = poll.totalVotes > 0 ? Math.round((opt.votes / poll.totalVotes) * 100) : 0;
                                    const isSelected = voted[poll.id] === idx;
                                    const isWinner = showResults && opt.votes === maxVotes;

                                    return (
                                        <button
                                            key={idx}
                                            onClick={() => poll.status === 'active' && handleVote(poll.id, idx)}
                                            disabled={hasVoted || poll.status === 'closed'}
                                            className={`w-full relative overflow-hidden rounded-xl border p-3 text-left transition-all group/opt ${isSelected
                                                    ? 'border-[var(--color-accent)] bg-[var(--color-accent-subtle)]'
                                                    : showResults
                                                        ? 'border-transparent bg-[var(--color-inset)]'
                                                        : 'border-[var(--color-border)] hover:border-[var(--color-accent)] hover:bg-[var(--color-accent-subtle)] cursor-pointer'
                                                }`}
                                        >
                                            {showResults && (
                                                <div
                                                    className={`absolute inset-0 rounded-xl transition-all duration-1000 ease-out ${isWinner ? 'bg-green-100 dark:bg-green-900/20' : 'bg-gray-100 dark:bg-gray-800'}`}
                                                    style={{ width: `${pct}%`, opacity: 0.3 }}
                                                />
                                            )}

                                            <div className="relative flex items-center justify-between z-10">
                                                <div className="flex items-center gap-2">
                                                    {isSelected && <CheckCircle2 className="w-4 h-4 text-[var(--color-accent)]" />}
                                                    <span className={`text-sm font-medium ${isSelected ? 'text-[var(--color-accent)]' : 'text-[var(--color-text-primary)]'}`}>
                                                        {opt.label}
                                                    </span>
                                                </div>
                                                {showResults && (
                                                    <span className={`text-sm font-bold ${isWinner ? 'text-green-600 dark:text-green-400' : 'text-[var(--color-text-muted)]'}`}>
                                                        {pct}%
                                                    </span>
                                                )}
                                            </div>
                                        </button>
                                    );
                                })}
                            </div>

                            <p className="text-xs mt-4 pt-4 border-t border-[var(--color-border)] text-[var(--color-text-muted)] text-right">
                                Posted on {poll.created}
                            </p>
                        </Card>
                    );
                })}
            </div>

            <Modal isOpen={showCreate} onClose={() => setShowCreate(false)} title="Create New Poll" size="md">
                <form onSubmit={e => { e.preventDefault(); toast.success('Poll published!'); setShowCreate(false); }} className="space-y-4">
                    <Input label="Question" required placeholder="What would you like to ask?" />
                    <div className="space-y-2">
                        <label className="text-sm font-medium text-[var(--color-text-secondary)]">Options</label>
                        <Input placeholder="Option 1" required />
                        <Input placeholder="Option 2" required />
                        <Input placeholder="Option 3 (Optional)" />
                    </div>

                    <div className="flex items-center gap-2 pt-4 border-t border-[var(--color-border)]">
                        <div className="flex-1">
                            <label className="flex items-center gap-2 text-sm text-[var(--color-text-secondary)] cursor-pointer">
                                <input type="checkbox" className="rounded border-gray-300 text-[var(--color-accent)] focus:ring-[var(--color-accent)]" />
                                <span>Allow multiple choice</span>
                            </label>
                        </div>
                        <Button variant="ghost" onClick={() => setShowCreate(false)}>Cancel</Button>
                        <Button type="submit">Publish Poll</Button>
                    </div>
                </form>
            </Modal>
        </div>
    );
}
