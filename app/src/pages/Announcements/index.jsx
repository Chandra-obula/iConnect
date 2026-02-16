import React, { useState } from 'react';
import { Search, Plus, Filter, Eye, ThumbsUp, MessageCircle } from 'lucide-react';
import Card from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import Badge from '../../components/ui/Badge';
import Modal from '../../components/ui/Modal';
import Input, { Textarea, Select } from '../../components/ui/Input';
import { PillTabs } from '../../components/ui/Tabs';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';

const annData = [
    { id: 1, title: 'Q1 All-Hands Meeting', category: 'Events', content: 'Join us for the quarterly all-hands meeting as we discuss our roadmap for 2026 and celebrate key milestones.', author: 'HR Team', date: 'Feb 10, 2026', views: 450, likes: 120, comments: 24, status: 'active' },
    { id: 2, title: 'New Remote Work Policy', category: 'Policy', content: 'We have updated our remote work guidelines to offer more flexibility. Please review the attached document for details.', author: 'Policy Team', date: 'Feb 08, 2026', views: 320, likes: 85, comments: 12, status: 'active' },
    { id: 3, title: 'Health & Wellness Session', category: 'Wellness', content: 'A session on mental health and stress management will be conducted this Friday at 3 PM.', author: 'Wellness Committee', date: 'Feb 05, 2026', views: 210, likes: 60, comments: 8, status: 'archived' },
];

export default function Announcements() {
    const { hasScope } = useAuth();
    const { toast } = useToast();
    const [activeTab, setActiveTab] = useState('all');
    const [search, setSearch] = useState('');
    const [showCreate, setShowCreate] = useState(false);
    const [selectedAnn, setSelectedAnn] = useState(null);

    const filtered = annData.filter(a =>
        (activeTab === 'all' || a.status === activeTab) &&
        (a.title.toLowerCase().includes(search.toLowerCase()) || a.content.toLowerCase().includes(search.toLowerCase()))
    );

    return (
        <div className="p-6 md:p-8 space-y-8 animate-fade-in">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div>
                    <h1 className="text-2xl font-bold tracking-tight" style={{ color: 'var(--color-text-primary)' }}>Announcements</h1>
                    <p className="text-sm mt-1" style={{ color: 'var(--color-text-secondary)' }}>Stay updated with company news, events, and policies.</p>
                </div>
                {hasScope('ic.announcements.create') && (
                    <Button onClick={() => setShowCreate(true)} className="gap-2 shadow-lg shadow-accent/20 transition-transform hover:scale-105">
                        <Plus className="w-4 h-4" /> New Announcement
                    </Button>
                )}
            </div>

            {/* Controls */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <PillTabs
                    tabs={[
                        { key: 'all', label: 'All Updates' },
                        { key: 'active', label: 'Active' },
                        { key: 'archived', label: 'Archived' }
                    ]}
                    active={activeTab}
                    onChange={setActiveTab}
                />
                <div className="relative max-w-xs w-full">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <input
                        type="text"
                        placeholder="Search announcements..."
                        className="w-full pl-9 pr-4 py-2 text-sm rounded-lg border bg-[var(--color-surface)] focus:ring-2 focus:ring-[var(--color-accent)] focus:border-[var(--color-accent)] outline-none transition-all"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />
                </div>
            </div>

            {/* Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filtered.map(item => (
                    <Card key={item.id} hoverable onClick={() => setSelectedAnn(item)} className="flex flex-col h-full border hover:border-[var(--color-accent-subtle)] transition-colors group">
                        <div className="flex justify-between items-start mb-4">
                            <Badge variant={item.category === 'Events' ? 'info' : item.category === 'Policy' ? 'danger' : 'success'}>
                                {item.category}
                            </Badge>
                            <span className="text-xs font-medium text-[var(--color-text-muted)]">{item.date}</span>
                        </div>

                        <h3 className="text-lg font-bold mb-2 line-clamp-2 group-hover:text-[var(--color-accent)] transition-colors" style={{ color: 'var(--color-text-primary)' }}>
                            {item.title}
                        </h3>

                        <p className="text-sm line-clamp-3 mb-6 flex-1" style={{ color: 'var(--color-text-secondary)' }}>
                            {item.content}
                        </p>

                        <div className="flex items-center justify-between pt-4 border-t border-[var(--color-border)] mt-auto">
                            <div className="flex items-center gap-4 text-xs font-medium text-[var(--color-text-muted)]">
                                <span className="flex items-center gap-1"><Eye className="w-3.5 h-3.5" /> {item.views}</span>
                                <span className="flex items-center gap-1"><ThumbsUp className="w-3.5 h-3.5" /> {item.likes}</span>
                                <span className="flex items-center gap-1"><MessageCircle className="w-3.5 h-3.5" /> {item.comments}</span>
                            </div>
                            <span className="text-xs font-medium text-[var(--color-text-secondary)]">By {item.author}</span>
                        </div>
                    </Card>
                ))}
            </div>

            {/* Create Modal */}
            <Modal isOpen={showCreate} onClose={() => setShowCreate(false)} title="Create Announcement" size="lg">
                <form onSubmit={(e) => { e.preventDefault(); toast.success('Announcement published successfully!'); setShowCreate(false); }} className="space-y-5">
                    <Input label="Title" required placeholder="Enter announcement title" />
                    <Select label="Category" required options={[{ value: 'events', label: 'Events' }, { value: 'policy', label: 'Policy' }, { value: 'wellness', label: 'Wellness' }]} />
                    <Textarea label="Content" required placeholder="Write your announcement details here..." rows={6} />

                    <div className="flex items-center gap-3 pt-4 border-t border-[var(--color-border)]">
                        <div className="flex-1">
                            <label className="flex items-center gap-2 text-sm text-[var(--color-text-secondary)] cursor-pointer">
                                <input type="checkbox" className="rounded border-gray-300 text-[var(--color-accent)] focus:ring-[var(--color-accent)]" />
                                <span>Send email notification</span>
                            </label>
                        </div>
                        <Button variant="ghost" onClick={() => setShowCreate(false)}>Cancel</Button>
                        <Button type="submit">Publish</Button>
                    </div>
                </form>
            </Modal>

            {/* Detail Modal */}
            <Modal isOpen={!!selectedAnn} onClose={() => setSelectedAnn(null)} title={selectedAnn?.category} size="2xl">
                {selectedAnn && (
                    <div className="space-y-6">
                        <div>
                            <h2 className="text-2xl font-bold mb-2" style={{ color: 'var(--color-text-primary)' }}>{selectedAnn.title}</h2>
                            <div className="flex items-center gap-2 text-sm text-[var(--color-text-muted)]">
                                <span>By {selectedAnn.author}</span>
                                <span>•</span>
                                <span>{selectedAnn.date}</span>
                            </div>
                        </div>

                        <div className="prose prose-sm max-w-none p-5 rounded-xl bg-[var(--color-inset)]" style={{ color: 'var(--color-text-primary)' }}>
                            <p>{selectedAnn.content}</p>
                            <p className="mt-4">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.</p>
                        </div>

                        <div className="flex justify-end gap-3 pt-4 border-t border-[var(--color-border)]">
                            <Button variant="outline" className="gap-2"><ThumbsUp className="w-4 h-4" /> Like</Button>
                            <Button onClick={() => { toast.success('Acknowledged!'); setSelectedAnn(null); }}>Acknowledge Read</Button>
                        </div>
                    </div>
                )}
            </Modal>
        </div>
    );
}
