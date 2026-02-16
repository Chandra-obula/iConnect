import React, { useState } from 'react';
import { PenLine, MessageCircle, Heart, Share2, Sparkles, User, Search } from 'lucide-react';
import Card from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import Badge from '../../components/ui/Badge';
import Avatar from '../../components/ui/Avatar';
import Modal from '../../components/ui/Modal';
import Input, { Textarea } from '../../components/ui/Input';
import { PillTabs } from '../../components/ui/Tabs';
import { useToast } from '../../context/ToastContext';

const blogData = [
    { id: 1, title: 'The Future of AI in Enterprise: A Deep Dive', excerpt: 'How artificial intelligence is reshaping cloud infrastructure and SaaS platforms.', author: 'Amit Patel', role: 'Sr. Engineer', date: 'Feb 10', readTime: '5 min', likes: 142, comments: 24, tags: ['AI', 'Cloud', 'Tech'], image: 'linear-gradient(135deg, #6366f1 0%, #a855f7 100%)' },
    { id: 2, title: 'Designing for Accessibility: Beyond Compliance', excerpt: 'Creating inclusive digital experiences for everyone, everywhere.', author: 'Sarah Jenkins', role: 'Product Designer', date: 'Feb 08', readTime: '4 min', likes: 89, comments: 15, tags: ['Design', 'UX', 'A11y'], image: 'linear-gradient(135deg, #3b82f6 0%, #2dd4bf 100%)' },
    { id: 3, title: 'Why Remote Work is Here to Stay', excerpt: 'Analyzing productivity trends and employee satisfaction in hybrid models.', author: 'John Doe', role: 'HR Manager', date: 'Feb 05', readTime: '6 min', likes: 210, comments: 45, tags: ['Culture', 'Remote', 'HR'], image: 'linear-gradient(135deg, #f97316 0%, #rn500 100%)' },
];

export default function Blogs() {
    const [activeTab, setActiveTab] = useState('All');
    const [showCreate, setShowCreate] = useState(false);
    const { toast } = useToast();

    return (
        <div className="p-6 md:p-8 space-y-8 animate-fade-in">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div>
                    <h1 className="text-2xl font-bold tracking-tight" style={{ color: 'var(--color-text-primary)' }}>Community Blogs</h1>
                    <p className="text-sm mt-1" style={{ color: 'var(--color-text-secondary)' }}>Share knowledge, stories, and insights with the team.</p>
                </div>
                <Button onClick={() => setShowCreate(true)} className="gap-2 shadow-lg shadow-accent/20 hover:scale-105 transition-transform"
                    style={{ background: 'linear-gradient(135deg, var(--color-accent) 0%, var(--color-accent-hover) 100%)' }}>
                    <PenLine className="w-4 h-4" /> Write Article
                </Button>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <PillTabs tabs={[{ key: 'All', label: 'All Posts' }, { key: 'Tech', label: 'Engineering' }, { key: 'Design', label: 'Design' }, { key: 'Culture', label: 'Culture' }]} active={activeTab} onChange={setActiveTab} />
                <div className="relative max-w-xs w-full">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <input type="text" placeholder="Search blogs..." className="w-full pl-9 pr-4 py-2 rounded-lg border bg-[var(--color-surface)] focus:ring-2 focus:ring-[var(--color-accent)] outline-none text-sm transition-all" />
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                {blogData.map(post => (
                    <div key={post.id} className="group relative overflow-hidden rounded-2xl border bg-[var(--color-surface)] shadow-lg transition-all hover:-translate-y-1 hover:shadow-xl cursor-pointer"
                        style={{ borderColor: 'var(--color-border)' }}>
                        <div className="h-48 relative overflow-hidden">
                            <div className="absolute inset-0 transition-transform duration-700 group-hover:scale-110" style={{ background: post.image }} />
                            <div className="absolute inset-0 bg-black/10 group-hover:bg-black/20 transition-colors" />
                            <Badge variant="default" className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm text-black shadow-sm border-0">{post.tags[0]}</Badge>
                        </div>

                        <div className="p-5 space-y-4">
                            <div>
                                <h3 className="text-lg font-bold line-clamp-2 leading-tight group-hover:text-[var(--color-accent)] transition-colors" style={{ color: 'var(--color-text-primary)' }}>
                                    {post.title}
                                </h3>
                                <p className="text-sm mt-2 line-clamp-2" style={{ color: 'var(--color-text-secondary)' }}>
                                    {post.excerpt}
                                </p>
                            </div>

                            <div className="flex items-center justify-between pt-4 border-t border-[var(--color-border)]">
                                <div className="flex items-center gap-2.5">
                                    <Avatar name={post.author} size="sm" />
                                    <div>
                                        <p className="text-xs font-semibold" style={{ color: 'var(--color-text-primary)' }}>{post.author}</p>
                                        <p className="text-[10px]" style={{ color: 'var(--color-text-muted)' }}>{post.date} • {post.readTime} read</p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-3 text-xs font-medium text-[var(--color-text-muted)]">
                                    <span className="flex items-center gap-1 group-hover:text-red-500 transition-colors"><Heart className="w-3.5 h-3.5" /> {post.likes}</span>
                                    <span className="flex items-center gap-1 group-hover:text-blue-500 transition-colors"><MessageCircle className="w-3.5 h-3.5" /> {post.comments}</span>
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            <Modal isOpen={showCreate} onClose={() => setShowCreate(false)} title="Create New Post" size="xl">
                <div className="space-y-5">
                    <div className="p-4 rounded-xl bg-gradient-to-r from-purple-50 to-blue-50 border border-blue-100 flex items-start gap-3">
                        <Sparkles className="w-5 h-5 text-purple-600 mt-0.5" />
                        <div>
                            <h4 className="text-sm font-semibold text-purple-900">AI Writing Assistant</h4>
                            <p className="text-xs text-purple-700 mt-0.5">Start typing your draft and I can help format, correct grammar, or suggest improvements.</p>
                        </div>
                    </div>
                    <Input label="Title" placeholder="Enter a catchy headline" required />
                    <Textarea label="Content" placeholder="Share your thoughts..." rows={8} required />
                    <Input label="Tags (comma separated)" placeholder="e.g. Technology, Design, Culture" />
                    <div className="flex justify-end gap-3 pt-4 border-t border-[var(--color-border)]">
                        <Button variant="ghost" onClick={() => setShowCreate(false)}>Cancel</Button>
                        <Button onClick={() => { toast.success('Post published!'); setShowCreate(false); }}>Publish Post</Button>
                    </div>
                </div>
            </Modal>
        </div>
    );
}
