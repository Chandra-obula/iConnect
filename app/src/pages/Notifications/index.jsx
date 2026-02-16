import React, { useState } from 'react';
import { Bell, CheckCheck, Megaphone, ClipboardList, PenLine, Clock, Settings, Trash2 } from 'lucide-react';
import Card from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import Badge from '../../components/ui/Badge';
import { useToast } from '../../context/ToastContext';

const notifData = [
    { id: 1, type: 'announcement', title: 'New announcement: Q1 All-Hands Meeting', body: 'Published by HR Team', time: '5 min ago', read: false },
    { id: 2, type: 'survey', title: 'Survey: Employee Engagement Q1', body: 'Please respond by Feb 20', time: '1 hour ago', read: false },
    { id: 3, type: 'blog', title: 'Blog post featured: AI in Enterprise', body: 'Your post was promoted to featured', time: '3 hours ago', read: false },
    { id: 4, type: 'approval', title: 'Leave request approved', body: 'Feb 15-16 approved by Rajesh Kumar', time: 'Yesterday', read: true },
    { id: 5, type: 'announcement', title: 'Updated Remote Work Policy', body: 'Please acknowledge by Feb 15', time: 'Yesterday', read: true },
    { id: 6, type: 'survey', title: 'Survey reminder: Benefits Feedback', body: 'Survey closes in 3 days', time: '2 days ago', read: true },
    { id: 7, type: 'blog', title: 'Comment on your blog post', body: '"Great insights!" — Amit Patel', time: '3 days ago', read: true },
    { id: 8, type: 'system', title: 'Password expires in 7 days', body: 'Update your password before Feb 19', time: '4 days ago', read: true },
];

const typeInfo = {
    announcement: { icon: Megaphone, color: 'bg-blue-50 text-blue-600' },
    survey: { icon: ClipboardList, color: 'bg-purple-50 text-purple-600' },
    blog: { icon: PenLine, color: 'bg-green-50 text-green-600' },
    approval: { icon: Clock, color: 'bg-orange-50 text-orange-600' },
    system: { icon: Settings, color: 'bg-gray-100 text-gray-600' },
};

export default function Notifications() {
    const [notifications, setNotifications] = useState(notifData);
    const [filter, setFilter] = useState('all');
    const { toast } = useToast();

    const markAllRead = () => {
        setNotifications(prev => prev.map(n => ({ ...n, read: true })));
        toast.success('All marked as read');
    };

    const filtered = notifications.filter(n => filter === 'all' || (filter === 'unread' && !n.read) || n.type === filter);

    return (
        <div className="p-4 md:p-6 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div><h1 className="text-xl md:text-2xl font-bold text-gray-900">Notifications</h1><p className="text-sm text-gray-500 mt-1">{notifications.filter(n => !n.read).length} unread notifications</p></div>
                <Button variant="outline" onClick={markAllRead} className="gap-2"><CheckCheck className="w-4 h-4" /> Mark all read</Button>
            </div>

            <div className="flex gap-1 overflow-x-auto">
                {['all', 'unread', 'announcement', 'survey', 'blog', 'approval'].map(f => (
                    <button key={f} onClick={() => setFilter(f)} className={`px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap capitalize transition-colors ${filter === f ? 'bg-primary-50 text-primary-700' : 'text-gray-500 hover:bg-gray-100'}`}>{f}</button>
                ))}
            </div>

            <Card noPadding>
                <div className="divide-y divide-gray-50">
                    {filtered.map(n => {
                        const info = typeInfo[n.type] || typeInfo.system;
                        const Icon = info.icon;
                        return (
                            <div key={n.id} className={`px-5 py-4 hover:bg-gray-50/50 transition-colors cursor-pointer flex items-start gap-4 ${!n.read ? 'bg-primary-50/30' : ''}`}>
                                <div className={`w-10 h-10 rounded-xl ${info.color} flex items-center justify-center shrink-0`}><Icon className="w-5 h-5" /></div>
                                <div className="flex-1 min-w-0">
                                    <p className={`text-sm ${!n.read ? 'font-semibold text-gray-900' : 'font-medium text-gray-700'}`}>{n.title}</p>
                                    <p className="text-xs text-gray-500 mt-0.5">{n.body}</p>
                                    <p className="text-xs text-gray-400 mt-1">{n.time}</p>
                                </div>
                                {!n.read && <span className="w-2.5 h-2.5 rounded-full bg-primary-500 shrink-0 mt-2" />}
                            </div>
                        );
                    })}
                </div>
            </Card>
        </div>
    );
}
