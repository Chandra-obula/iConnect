import React, { useState } from 'react';
import {
    Clock, MapPin, Megaphone, CheckCircle, ArrowRight,
    LogIn, LogOut, Timer, ChevronRight, Eye, PenLine,
    TrendingUp, Calendar, Zap
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../context/ThemeContext';
import Card, { StatCard } from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import Badge from '../../components/ui/Badge';
import { PillTabs } from '../../components/ui/Tabs';

export default function Dashboard() {
    const { user } = useAuth();
    const { theme } = useTheme();
    const [checkedIn, setCheckedIn] = useState(false);
    const [activeTab, setActiveTab] = useState('overview');

    const greeting = new Date().getHours() < 12 ? 'Good morning' : new Date().getHours() < 17 ? 'Good afternoon' : 'Good evening';

    const announcements = [
        { id: 1, title: 'Q1 All-Hands Meeting', category: 'event', time: '2h ago', ack: true },
        { id: 2, title: 'New Remote Work Policy', category: 'policy', time: '1d ago', ack: true },
        { id: 3, title: 'Office Maintenance Alert', category: 'alert', time: '2d ago', ack: false },
    ];

    return (
        <div className="p-6 md:p-8 space-y-8 animate-fade-in relative z-0">
            {/* Hero Section */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b" style={{ borderColor: 'var(--color-border)' }}>
                <div>
                    <h1 className="text-3xl font-bold tracking-tight mb-2" style={{ color: 'var(--color-text-primary)' }}>
                        {greeting}, {user.display_name.split(' ')[0]}
                    </h1>
                    <p className="text-base font-medium" style={{ color: 'var(--color-text-secondary)' }}>
                        Here's what's happening in your workspace today.
                    </p>
                </div>
                <div className="flex items-center gap-3">
                    <Button variant="outline" className="gap-2" style={{ backgroundColor: 'var(--color-surface)', backdropFilter: 'blur(8px)' }}>
                        <Calendar className="w-4 h-4" /> Schedule
                    </Button>
                    {!checkedIn ? (
                        <Button
                            onClick={() => setCheckedIn(true)}
                            className="px-6 shadow-lg shadow-accent/20 hover:shadow-accent/40 transition-all"
                            style={{ background: 'linear-gradient(135deg, var(--color-accent) 0%, var(--color-accent-hover) 100%)' }}
                        >
                            <LogIn className="w-4 h-4 mr-2" /> Check In
                        </Button>
                    ) : (
                        <Button
                            onClick={() => setCheckedIn(false)}
                            variant="danger"
                            className="px-6 bg-red-50 text-red-600 hover:bg-red-100 border-red-100"
                        >
                            <LogOut className="w-4 h-4 mr-2" /> Check Out
                        </Button>
                    )}
                </div>
            </div>

            {/* Stats Overview */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                <StatCard title="Attendance" value={checkedIn ? "Checked In" : "Away"} icon={Clock} accentColor="var(--color-teal)" />
                <StatCard title="Pending Approvals" value="3" change="+2" icon={CheckCircle} accentColor="var(--color-warning)" />
                <StatCard title="Unread Updates" value="5" icon={Megaphone} accentColor="var(--color-accent)" />
                <StatCard title="Leave Balance" value="12 Days" icon={Zap} accentColor="var(--color-lavender)" />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Main Feed */}
                <div className="lg:col-span-2 space-y-8">
                    {/* Check-in Status Banner */}
                    {checkedIn && (
                        <div className="relative overflow-hidden rounded-2xl p-6 flex items-center justify-between shadow-sm animate-slide-up"
                            style={{ background: 'linear-gradient(to right, var(--color-success-subtle), transparent)', border: '1px solid var(--color-success-subtle)' }}>
                            <div className="flex items-center gap-4 relative z-10">
                                <div className="w-12 h-12 rounded-full flex items-center justify-center shadow-md bg-white">
                                    <Timer className="w-6 h-6 text-green-500" />
                                </div>
                                <div>
                                    <p className="font-semibold text-green-900">You're actively checked in</p>
                                    <p className="text-sm text-green-700 mt-0.5 flex items-center gap-1.5">
                                        Since 09:00 AM • <MapPin className="w-3 h-3" /> Hyderabad Office
                                    </p>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Announcements */}
                    <div>
                        <div className="flex items-center justify-between mb-4">
                            <h2 className="text-lg font-bold" style={{ color: 'var(--color-text-primary)' }}>Latest Announcements</h2>
                            <Link to="/announcements" className="text-sm font-medium hover:underline flex items-center gap-1" style={{ color: 'var(--color-accent)' }}>
                                View all <ChevronRight className="w-4 h-4" />
                            </Link>
                        </div>
                        <div className="space-y-3">
                            {announcements.map((ann, i) => (
                                <div key={ann.id} className="group relative overflow-hidden rounded-xl border p-5 transition-all hover:shadow-md cursor-pointer"
                                    style={{ backgroundColor: 'var(--color-surface)', borderColor: 'var(--color-border)' }}>
                                    <div className="flex items-start justify-between gap-4">
                                        <div className="flex-1">
                                            <div className="flex items-center gap-2 mb-2">
                                                <Badge variant={ann.category === 'alert' ? 'danger' : ann.category === 'event' ? 'info' : 'purple'}>{ann.category}</Badge>
                                                <span className="text-xs" style={{ color: 'var(--color-text-muted)' }}>{ann.time}</span>
                                            </div>
                                            <h3 className="text-base font-semibold group-hover:text-[var(--color-accent)] transition-colors" style={{ color: 'var(--color-text-primary)' }}>{ann.title}</h3>
                                        </div>
                                        {ann.ack && (
                                            <div className="w-8 h-8 rounded-full flex items-center justify-center bg-orange-50 text-orange-600 shrink-0" title="Requires acknowledgment">
                                                <span className="w-2 h-2 rounded-full bg-orange-500 animate-pulse" />
                                            </div>
                                        )}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Sidebar Widgets */}
                <div className="space-y-6">
                    <Card title="Quick Actions">
                        <div className="grid grid-cols-2 gap-3">
                            {[
                                { label: 'New Post', icon: PenLine, to: '/blogs', color: 'bg-blue-50 text-blue-600' },
                                { label: 'Policy', icon: Eye, to: '/knowledge-base', color: 'bg-purple-50 text-purple-600' },
                                { label: 'Events', icon: Calendar, to: '/announcements', color: 'bg-orange-50 text-orange-600' },
                                { label: 'Analytics', icon: TrendingUp, to: '/admin', color: 'bg-green-50 text-green-600' },
                            ].map(action => (
                                <Link key={action.label} to={action.to} className="flex flex-col items-center gap-2 p-4 rounded-xl border hover:shadow-sm transition-all group hover:-translate-y-0.5"
                                    style={{ backgroundColor: 'var(--color-surface)', borderColor: 'var(--color-border)' }}>
                                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center transition-transform group-hover:scale-110 ${action.color}`}>
                                        <action.icon className="w-5 h-5" />
                                    </div>
                                    <span className="text-xs font-medium" style={{ color: 'var(--color-text-secondary)' }}>{action.label}</span>
                                </Link>
                            ))}
                        </div>
                    </Card>

                    <Card title="Team Engagement">
                        <div className="space-y-4">
                            <div>
                                <div className="flex justify-between text-xs font-medium mb-1.5">
                                    <span style={{ color: 'var(--color-text-secondary)' }}>Survey Completion</span>
                                    <span style={{ color: 'var(--color-accent)' }}>72%</span>
                                </div>
                                <div className="h-2 rounded-full bg-gray-100 overflow-hidden">
                                    <div className="h-full rounded-full transition-all duration-1000 ease-out w-[72%]" style={{ backgroundColor: 'var(--color-accent)' }} />
                                </div>
                            </div>
                            <div className="pt-4 border-t" style={{ borderColor: 'var(--color-border)' }}>
                                <p className="text-sm font-medium mb-3" style={{ color: 'var(--color-text-primary)' }}>Poll: Office Outing?</p>
                                <div className="space-y-2">
                                    <button className="w-full text-left px-3 py-2 rounded-lg text-sm font-medium border hover:border-[var(--color-accent)] hover:bg-[var(--color-accent-subtle)] transition-colors"
                                        style={{ borderColor: 'var(--color-border)', color: 'var(--color-text-secondary)' }}>
                                        Friday Evening
                                    </button>
                                    <button className="w-full text-left px-3 py-2 rounded-lg text-sm font-medium border hover:border-[var(--color-accent)] hover:bg-[var(--color-accent-subtle)] transition-colors"
                                        style={{ borderColor: 'var(--color-border)', color: 'var(--color-text-secondary)' }}>
                                        Saturday Morning
                                    </button>
                                </div>
                            </div>
                        </div>
                    </Card>
                </div>
            </div>
        </div>
    );
}
