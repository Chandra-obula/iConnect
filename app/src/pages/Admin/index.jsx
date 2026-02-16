import React, { useState } from 'react';
import { Settings, FileText, Users, Shield, Activity, Eye, Trash2, CheckCircle, XCircle, Clock, Filter, AlertTriangle, Plus } from 'lucide-react';
import Card from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import Badge from '../../components/ui/Badge';
import SearchBar from '../../components/ui/SearchBar';
import { PillTabs } from '../../components/ui/Tabs';
import { useToast } from '../../context/ToastContext';

const contentItems = [
    { id: 1, title: 'Q1 All-Hands Meeting', type: 'Announcement', status: 'Active', author: 'HR Team', date: '2026-02-12', views: 122 },
    { id: 2, title: 'Remote Work Policy 2026', type: 'Policy', status: 'Active', author: 'Policy Team', date: '2026-02-11', views: 89 },
    { id: 3, title: 'Scaling Microservices at iNexus', type: 'Blog', status: 'Published', author: 'Amit Patel', date: '2026-02-10', views: 234 },
    { id: 4, title: 'VPN Setup Guide', type: 'Guide', status: 'Published', author: 'IT Support', date: '2026-01-20', views: 189 },
    { id: 5, title: 'New blog post (pending)', type: 'Blog', status: 'Pending', author: 'New User', date: '2026-02-12', views: 0 },
];

const auditLogs = [
    { id: 1, action: 'Announcement Published', actor: 'admin@company.com', target: 'Q1 All-Hands Meeting', time: '10:00 AM', result: 'Success' },
    { id: 2, action: 'User Checked In', actor: 'priya.sharma@company.com', target: 'Attendance', time: '09:05 AM', result: 'Success' },
    { id: 3, action: 'Article Created', actor: 'it.support@company.com', target: 'VPN Setup Guide', time: '02:30 PM', result: 'Success' },
    { id: 4, action: 'Auth Fail', actor: 'user@company.com', target: 'Admin Center', time: '11:20 AM', result: 'Denied' },
    { id: 5, action: 'Survey Published', actor: 'admin@company.com', target: 'Employee Engagement', time: '09:00 AM', result: 'Success' },
];

export default function AdminCenter() {
    const [tab, setTab] = useState('content');
    const [search, setSearch] = useState('');
    const { toast } = useToast();

    const tabs = [
        { key: 'content', label: 'Content Management' },
        { key: 'segments', label: 'Audience Segments' },
        { key: 'audit', label: 'Audit Logs' },
    ];

    return (
        <div className="p-6 md:p-8 space-y-8 animate-fade-in relative z-0">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-6 border-b border-[var(--color-border)]">
                <div>
                    <h1 className="text-2xl font-bold tracking-tight" style={{ color: 'var(--color-text-primary)' }}>Admin Center</h1>
                    <p className="text-sm mt-1" style={{ color: 'var(--color-text-secondary)' }}>Manage content, users, and security settings.</p>
                </div>
                <div className="flex items-center gap-3">
                    <Button variant="outline" className="gap-2"><Settings className="w-4 h-4" /> Global Settings</Button>
                    <Button className="gap-2 bg-gradient-to-r from-purple-600 to-indigo-600 border-0 shadow-lg shadow-purple-500/20 text-white hover:scale-105 transition-transform">
                        <Shield className="w-4 h-4" /> Security
                    </Button>
                </div>
            </div>

            <div className="flex gap-1 border-b border-[var(--color-border)] mb-8 overflow-x-auto pb-px">
                {tabs.map(t => (
                    <button
                        key={t.key}
                        onClick={() => setTab(t.key)}
                        className={`px-4 py-2.5 text-sm font-medium border-b-2 transition-colors whitespace-nowrap ${tab === t.key ? 'border-[var(--color-accent)] text-[var(--color-accent)]' : 'border-transparent text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)]'}`}
                    >
                        {t.label}
                    </button>
                ))}
            </div>

            {tab === 'content' && (
                <div className="space-y-6 animate-fade-in">
                    <div className="flex flex-col sm:flex-row justify-between gap-4">
                        <SearchBar value={search} onChange={setSearch} placeholder="Search content..." className="max-w-md w-full" />
                        <div className="flex gap-2">
                            <Button variant="outline"><Filter className="w-4 h-4 mr-2" /> Filter</Button>
                            <Button><Plus className="w-4 h-4 mr-2" /> Create New</Button>
                        </div>
                    </div>

                    <Card noPadding className="overflow-hidden shadow-sm border border-[var(--color-border)]">
                        <table className="w-full text-sm text-left">
                            <thead className="bg-[var(--color-inset)] text-[var(--color-text-muted)] uppercase tracking-wider text-xs font-semibold">
                                <tr>
                                    <th className="px-6 py-4">Title</th>
                                    <th className="px-6 py-4">Type</th>
                                    <th className="px-6 py-4">Status</th>
                                    <th className="px-6 py-4">Author</th>
                                    <th className="px-6 py-4 text-center">Views</th>
                                    <th className="px-6 py-4 text-right">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-[var(--color-border)] bg-[var(--color-surface)]">
                                {contentItems.filter(c => c.title.toLowerCase().includes(search.toLowerCase())).map((item) => (
                                    <tr key={item.id} className="hover:bg-[var(--color-sidebar-hover)] transition-colors group">
                                        <td className="px-6 py-4 font-medium" style={{ color: 'var(--color-text-primary)' }}>{item.title}</td>
                                        <td className="px-6 py-4"><Badge variant="default">{item.type}</Badge></td>
                                        <td className="px-6 py-4">
                                            <Badge variant={item.status === 'Active' ? 'success' : item.status === 'Pending' ? 'warning' : 'default'}>
                                                {item.status}
                                            </Badge>
                                        </td>
                                        <td className="px-6 py-4 text-[var(--color-text-secondary)]">{item.author}</td>
                                        <td className="px-6 py-4 text-center text-[var(--color-text-muted)] font-mono">{item.views}</td>
                                        <td className="px-6 py-4 text-right">
                                            <div className="flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                                <button className="p-1.5 rounded hover:bg-blue-50 text-blue-600 transition-colors" title="View"><Eye className="w-4 h-4" /></button>
                                                <button className="p-1.5 rounded hover:bg-red-50 text-red-600 transition-colors" onClick={() => toast.success('Item deleted')} title="Delete"><Trash2 className="w-4 h-4" /></button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </Card>
                </div>
            )}

            {tab === 'audit' && (
                <div className="space-y-6 animate-fade-in">
                    <Card noPadding className="overflow-hidden shadow-sm border border-[var(--color-border)]">
                        <table className="w-full text-sm text-left">
                            <thead className="bg-[var(--color-inset)] text-[var(--color-text-muted)] uppercase tracking-wider text-xs font-semibold">
                                <tr>
                                    <th className="px-6 py-4">Action</th>
                                    <th className="px-6 py-4">Actor</th>
                                    <th className="px-6 py-4">Target</th>
                                    <th className="px-6 py-4">Time</th>
                                    <th className="px-6 py-4 text-right">Result</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-[var(--color-border)] bg-[var(--color-surface)]">
                                {auditLogs.map((log) => (
                                    <tr key={log.id} className="hover:bg-[var(--color-sidebar-hover)] transition-colors">
                                        <td className="px-6 py-4 font-medium" style={{ color: 'var(--color-text-primary)' }}>{log.action}</td>
                                        <td className="px-6 py-4 text-[var(--color-text-secondary)] font-mono text-xs">{log.actor}</td>
                                        <td className="px-6 py-4 text-[var(--color-text-secondary)]">{log.target}</td>
                                        <td className="px-6 py-4 text-[var(--color-text-muted)] text-xs font-mono">{log.time}</td>
                                        <td className="px-6 py-4 text-right">
                                            <Badge variant={log.result === 'Success' ? 'success' : 'danger'}>{log.result}</Badge>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </Card>
                </div>
            )}

            {tab === 'segments' && (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 animate-fade-in">
                    {[
                        { id: 1, name: 'All Employees', rule: 'System Default', count: 1850 },
                        { id: 2, name: 'Engineering Dept', rule: 'dept == "Engineering"', count: 450 },
                        { id: 3, name: 'Leadership', rule: 'role == "VP" OR "Director"', count: 45 },
                        { id: 4, name: 'Remote Workers', rule: 'loc == "Remote"', count: 120 },
                    ].map(seg => (
                        <Card key={seg.id} className="hover:border-[var(--color-accent)] transition-colors cursor-pointer group">
                            <div className="flex justify-between items-start mb-4">
                                <div className="w-10 h-10 rounded-lg bg-[var(--color-inset)] flex items-center justify-center shrink-0 group-hover:bg-[var(--color-accent-subtle)] transition-colors">
                                    <Users className="w-5 h-5 text-[var(--color-text-muted)] group-hover:text-[var(--color-accent)]" />
                                </div>
                                <div className="text-right">
                                    <span className="text-2xl font-bold" style={{ color: 'var(--color-text-primary)' }}>{seg.count}</span>
                                    <p className="text-xs text-[var(--color-text-muted)]">Users</p>
                                </div>
                            </div>
                            <h3 className="text-lg font-semibold mb-1" style={{ color: 'var(--color-text-primary)' }}>{seg.name}</h3>
                            <p className="text-xs font-mono bg-[var(--color-inset)] px-2 py-1 rounded inline-block" style={{ color: 'var(--color-text-secondary)' }}>Rule: {seg.rule}</p>
                        </Card>
                    ))}
                </div>
            )}
        </div>
    );
}
