import React, { useState } from 'react';
import { Search, Hash, BookOpen, ExternalLink, ThumbsUp, ChevronRight } from 'lucide-react';
import Card from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import Badge from '../../components/ui/Badge';
import Input from '../../components/ui/Input';
import { PillTabs } from '../../components/ui/Tabs';
import { useToast } from '../../context/ToastContext';

const kbData = [
    { id: 1, title: 'How to setup VPN access?', category: 'IT', tags: ['access', 'vpn', 'networking'], views: 120, likes: 45, date: 'Feb 10, 2026' },
    { id: 2, title: 'Remote Work Expense Policy', category: 'HR', tags: ['policy', 'remote', 'expenses'], views: 98, likes: 23, date: 'Feb 05, 2026' },
    { id: 3, title: 'Employee Benefits Guide 2026', category: 'HR', tags: ['benefits', 'guide', 'health'], views: 87, likes: 12, date: 'Jan 28, 2026' },
    { id: 4, title: 'Setting up Outlook on Mobile', category: 'IT', tags: ['outlook', 'email', 'mobile'], views: 65, likes: 10, date: 'Jan 22, 2026' },
];

export default function KnowledgeBase() {
    const [activeCat, setActiveCat] = useState('All');
    const [search, setSearch] = useState('');
    const [selectedArticle, setSelectedArticle] = useState(null);
    const { toast } = useToast();

    const filtered = kbData.filter(item =>
        (activeCat === 'All' || item.category === activeCat) &&
        (item.title.toLowerCase().includes(search.toLowerCase()) || item.tags.some(t => t.includes(search)))
    );

    return (
        <div className="p-6 md:p-8 space-y-8 animate-fade-in relative">
            {/* Hero Section */}
            <div className="relative rounded-2xl p-8 overflow-hidden bg-[var(--color-primary-subtle)] border border-[var(--color-accent-subtle)] shadow-sm">
                <div className="absolute inset-0 opacity-20 bg-[url('https://source.unsplash.com/random/1200x400/?gradient')] bg-cover bg-center mix-blend-overlay" />
                <div className="relative z-10 max-w-2xl mx-auto text-center space-y-4">
                    <h1 className="text-3xl font-extrabold tracking-tight" style={{ color: 'var(--color-text-primary)' }}>Knowledge Base</h1>
                    <p className="text-lg" style={{ color: 'var(--color-text-secondary)' }}>
                        Find answers, policies, and guides to help you work better.
                    </p>
                    <div className="relative max-w-lg mx-auto">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                        <input
                            type="text"
                            placeholder="Search for articles, guides, or tags..."
                            className="w-full pl-12 pr-4 py-3 rounded-xl border shadow-sm focus:ring-2 focus:ring-[var(--color-accent)] focus:border-[var(--color-accent)] outline-none text-base transition-all"
                            style={{ backgroundColor: 'var(--color-surface)', color: 'var(--color-text-primary)' }}
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                        />
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
                {/* Sidebar Nav */}
                <div className="lg:col-span-1 space-y-6">
                    <Card title="Categories" noPadding>
                        <div className="flex flex-col p-2 space-y-1">
                            {['All', 'HR', 'IT', 'Legal', 'Finance', 'Operations'].map(cat => (
                                <button
                                    key={cat}
                                    onClick={() => setActiveCat(cat)}
                                    className={`flex items-center justify-between px-4 py-2.5 rounded-lg text-sm font-medium transition-colors ${activeCat === cat ? 'bg-[var(--color-accent-subtle)] text-[var(--color-accent)]' : 'text-[var(--color-text-secondary)] hover:bg-[var(--color-sidebar-hover)]'}`}
                                >
                                    {cat}
                                    {activeCat === cat && <ChevronRight className="w-4 h-4 ml-2" />}
                                </button>
                            ))}
                        </div>
                    </Card>

                    <Card title="Popular Tags" noPadding>
                        <div className="p-4 flex flex-wrap gap-2">
                            {['vpn', 'remote', 'policy', 'wellness', 'benefits', 'email'].map(tag => (
                                <Badge key={tag} variant="default" className="cursor-pointer hover:bg-[var(--color-accent-subtle)] hover:text-[var(--color-accent)] transition-colors">
                                    #{tag}
                                </Badge>
                            ))}
                        </div>
                    </Card>
                </div>

                {/* Content Area */}
                <div className="lg:col-span-3 space-y-6">
                    <div className="flex items-center justify-between mb-4">
                        <h2 className="text-xl font-bold" style={{ color: 'var(--color-text-primary)' }}>
                            {activeCat === 'All' ? 'Recent Articles' : `${activeCat} Articles`}
                        </h2>
                        <span className="text-sm font-medium text-[var(--color-text-muted)]">{filtered.length} results found</span>
                    </div>

                    <div className="grid gap-4">
                        {filtered.map(article => (
                            <Card key={article.id} hoverable onClick={() => setSelectedArticle(article)} className="transition-transform hover:-translate-y-1">
                                <div className="flex items-start justify-between gap-4">
                                    <div className="flex-1 space-y-2">
                                        <div className="flex items-center gap-2 mb-1">
                                            <Badge variant={article.category === 'IT' ? 'info' : 'warning'}>{article.category}</Badge>
                                            <span className="text-xs text-[var(--color-text-muted)]">{article.date}</span>
                                        </div>
                                        <h3 className="text-lg font-bold group-hover:text-[var(--color-accent)] transition-colors" style={{ color: 'var(--color-text-primary)' }}>{article.title}</h3>
                                        <div className="flex items-center gap-2 mt-3">
                                            {article.tags.map(t => (
                                                <span key={t} className="text-xs font-medium px-2 py-1 rounded bg-[var(--color-inset)] text-[var(--color-text-secondary)]">#{t}</span>
                                            ))}
                                        </div>
                                    </div>
                                    <div className="flex flex-col items-end gap-1 text-xs font-medium text-[var(--color-text-muted)]">
                                        <span className="flex items-center gap-1"><BookOpen className="w-3.5 h-3.5" /> {article.views} views</span>
                                        <span className="flex items-center gap-1"><ThumbsUp className="w-3.5 h-3.5" /> {article.likes} likes</span>
                                    </div>
                                </div>
                            </Card>
                        ))}
                    </div>
                </div>
            </div>

            {/* Article Viewer Modal */}
            {selectedArticle && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[var(--color-overlay)] backdrop-blur-sm animate-fade-in" onClick={() => setSelectedArticle(null)}>
                    <div className="relative w-full max-w-3xl max-h-[90vh] flex flex-col rounded-2xl shadow-2xl overflow-hidden bg-[var(--color-elevated)] animate-zoom-in" onClick={e => e.stopPropagation()}>
                        <div className="px-6 py-4 flex items-center justify-between border-b border-[var(--color-border)]">
                            <h2 className="text-lg font-bold truncate pr-4" style={{ color: 'var(--color-text-primary)' }}>{selectedArticle.title}</h2>
                            <button
                                onClick={() => setSelectedArticle(null)}
                                className="p-2 rounded-full hover:bg-[var(--color-sidebar-hover)] transition-colors"
                                style={{ color: 'var(--color-text-muted)' }}
                            >
                                ✕
                            </button>
                        </div>
                        <div className="p-8 overflow-y-auto space-y-6 prose prose-sm max-w-none" style={{ color: 'var(--color-text-primary)' }}>
                            <p>This is a placeholder for the article content. In a real application, this would fetch the full Markdown content from the backend based on the article ID.</p>
                            <h3>Key Takeaways</h3>
                            <ul>
                                <li>Ensure you are connected to the secure network.</li>
                                <li>Use multi-factor authentication for login.</li>
                                <li>Keep your credentials confidential.</li>
                            </ul>
                            <p>For more help, contact <a href="#" className="underline text-[var(--color-accent)]">IT Support</a>.</p>
                        </div>
                        <div className="px-6 py-4 border-t border-[var(--color-border)] bg-[var(--color-inset)] flex justify-between items-center">
                            <Button variant="outline" className="gap-2"><ExternalLink className="w-4 h-4" /> Open in New Tab</Button>
                            <Button onClick={() => toast.success('Article helpful!')} variant="secondary" className="gap-2"><ThumbsUp className="w-4 h-4" /> Was this helpful?</Button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
