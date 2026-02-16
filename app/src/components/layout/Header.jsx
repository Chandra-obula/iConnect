import React, { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
    Menu, Search, Bell, User, Settings, LogOut,
    ChevronDown, ExternalLink, Moon, Sun, Monitor
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../context/ThemeContext';
import Avatar from '../ui/Avatar';
import SearchBar from '../ui/SearchBar';
import Badge from '../ui/Badge';

export default function Header({ onMenuClick }) {
    const { user, logout } = useAuth();
    const { theme, toggle } = useTheme();
    const [showNotifications, setShowNotifications] = useState(false);
    const [showProfile, setShowProfile] = useState(false);
    const [showSearch, setShowSearch] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');
    const profileRef = useRef(null);
    const notifRef = useRef(null);

    useEffect(() => {
        const handler = (e) => {
            if (profileRef.current && !profileRef.current.contains(e.target)) setShowProfile(false);
            if (notifRef.current && !notifRef.current.contains(e.target)) setShowNotifications(false);
        };
        document.addEventListener('mousedown', handler);
        return () => document.removeEventListener('mousedown', handler);
    }, []);

    const notifications = [
        { id: 1, title: 'New announcement: Q1 All-Hands Meeting', body: 'Published by HR Team', time: '5 min ago', unread: true, category: 'announcement' },
        { id: 2, title: 'Survey: Employee Engagement Q1', body: 'Please respond by Feb 20', time: '1 hour ago', unread: true, category: 'survey' },
        { id: 3, title: 'Blog post featured: AI in Enterprise', body: 'Your post was promoted', time: '3 hours ago', unread: false, category: 'blog' },
        { id: 4, title: 'Leave request approved', body: 'Feb 15-16 approved by manager', time: 'Yesterday', unread: false, category: 'approval' },
    ];

    const unreadCount = notifications.filter(n => n.unread).length;

    return (
        <header className="sticky top-0 z-30 transition-colors duration-300"
            style={{
                backgroundColor: 'var(--color-header-bg)',
                backdropFilter: 'blur(12px)',
                borderBottom: '1px solid var(--color-border)',
            }}
        >
            <div className="flex items-center justify-between h-16 px-4 lg:px-6 max-w-[1920px] mx-auto">
                {/* Left */}
                <div className="flex items-center gap-4 flex-1">
                    <button
                        onClick={onMenuClick}
                        className="lg:hidden p-2 rounded-lg hover:bg-[var(--color-sidebar-hover)] transition-colors"
                        style={{ color: 'var(--color-text-secondary)' }}
                    >
                        <Menu className="w-5 h-5" />
                    </button>

                    {/* Desktop Search */}
                    <div className="hidden md:block w-full max-w-lg">
                        <SearchBar value={searchQuery} onChange={setSearchQuery} placeholder="Search announcements, articles, people..." />
                    </div>

                    {/* Mobile Search Toggle */}
                    <button
                        onClick={() => setShowSearch(!showSearch)}
                        className="md:hidden p-2 rounded-lg transition-colors hover:bg-[var(--color-sidebar-hover)]"
                        style={{ color: 'var(--color-text-secondary)' }}
                    >
                        <Search className="w-5 h-5" />
                    </button>
                </div>

                {/* Right */}
                <div className="flex items-center gap-2 sm:gap-4 pl-4">
                    {/* Theme Toggle */}
                    <button
                        onClick={toggle}
                        className="p-2 rounded-lg hover:bg-[var(--color-sidebar-hover)] transition-colors group relative"
                        style={{ color: 'var(--color-text-secondary)' }}
                        title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
                    >
                        {theme === 'dark' ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
                    </button>

                    {/* Notifications */}
                    <div ref={notifRef} className="relative">
                        <button
                            onClick={() => { setShowNotifications(!showNotifications); setShowProfile(false); }}
                            className="p-2 rounded-lg hover:bg-[var(--color-sidebar-hover)] transition-colors relative"
                            style={{ color: 'var(--color-text-secondary)' }}
                        >
                            <Bell className="w-5 h-5" />
                            {unreadCount > 0 && (
                                <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full ring-2 ring-[var(--color-bg)] bg-[var(--color-danger)]" />
                            )}
                        </button>

                        {showNotifications && (
                            <div className="absolute right-0 mt-3 w-80 sm:w-96 rounded-xl shadow-xl border animate-slide-down overflow-hidden z-50"
                                style={{ backgroundColor: 'var(--color-elevated)', borderColor: 'var(--color-border)' }}>
                                <div className="flex items-center justify-between px-4 py-3 border-b" style={{ borderColor: 'var(--color-border)' }}>
                                    <h3 className="text-sm font-semibold" style={{ color: 'var(--color-text-primary)' }}>Notifications</h3>
                                    <button className="text-xs font-medium hover:underline" style={{ color: 'var(--color-accent)' }}>Mark all read</button>
                                </div>
                                <div className="max-h-[320px] overflow-y-auto">
                                    {notifications.map(notif => (
                                        <div key={notif.id} className="px-4 py-3 hover:bg-[var(--color-sidebar-hover)] transition-colors cursor-pointer border-b last:border-0"
                                            style={{ borderColor: 'var(--color-border)', backgroundColor: notif.unread ? 'var(--color-accent-muted)' : 'transparent' }}>
                                            <div className="flex items-start gap-3">
                                                <div className={`w-2 h-2 rounded-full mt-1.5 shrink-0 ${notif.unread ? 'bg-[var(--color-accent)]' : 'bg-transparent'}`} />
                                                <div className="min-w-0 flex-1">
                                                    <p className="text-sm font-medium truncate" style={{ color: 'var(--color-text-primary)' }}>{notif.title}</p>
                                                    <p className="text-xs mt-0.5 line-clamp-2" style={{ color: 'var(--color-text-secondary)' }}>{notif.body}</p>
                                                    <p className="text-[10px] mt-1" style={{ color: 'var(--color-text-muted)' }}>{notif.time}</p>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>

                    <div className="w-px h-6 mx-1 bg-[var(--color-border)] hidden sm:block" />

                    {/* Profile Dropdown */}
                    <div ref={profileRef} className="relative">
                        <button
                            onClick={() => { setShowProfile(!showProfile); setShowNotifications(false); }}
                            className="flex items-center gap-2.5 p-1 rounded-lg hover:bg-[var(--color-sidebar-hover)] transition-colors"
                        >
                            <Avatar name={user.display_name} size="sm" />
                            <div className="hidden sm:block text-left">
                                <p className="text-sm font-medium leading-none mb-0.5" style={{ color: 'var(--color-text-primary)' }}>{user.display_name}</p>
                                <p className="text-[11px] font-medium leading-none" style={{ color: 'var(--color-text-muted)' }}>{user.designation}</p>
                            </div>
                            <ChevronDown className="w-4 h-4 hidden sm:block" style={{ color: 'var(--color-text-muted)' }} />
                        </button>

                        {showProfile && (
                            <div className="absolute right-0 mt-3 w-64 rounded-xl shadow-xl border animate-slide-down overflow-hidden z-50"
                                style={{ backgroundColor: 'var(--color-elevated)', borderColor: 'var(--color-border)' }}>
                                <div className="px-5 py-4 border-b" style={{ borderColor: 'var(--color-border)' }}>
                                    <p className="text-sm font-semibold truncate" style={{ color: 'var(--color-text-primary)' }}>{user.display_name}</p>
                                    <p className="text-xs truncate mb-2" style={{ color: 'var(--color-text-muted)' }}>{user.email}</p>
                                    <Badge variant="primary" className="text-[10px]">{user.role}</Badge>
                                </div>
                                <div className="py-1.5">
                                    <Link to="/profile" className="flex items-center gap-3 px-5 py-2.5 text-sm transition-colors hover:bg-[var(--color-sidebar-hover)]" style={{ color: 'var(--color-text-secondary)' }}>
                                        <User className="w-4 h-4" /> My Profile
                                    </Link>
                                    <Link to="/profile" className="flex items-center gap-3 px-5 py-2.5 text-sm transition-colors hover:bg-[var(--color-sidebar-hover)]" style={{ color: 'var(--color-text-secondary)' }}>
                                        <Settings className="w-4 h-4" /> Preferences
                                    </Link>
                                    <div className="border-t my-1.5" style={{ borderColor: 'var(--color-border)' }} />
                                    <button onClick={logout} className="w-full flex items-center gap-3 px-5 py-2.5 text-sm transition-colors hover:bg-[var(--color-danger-subtle)]" style={{ color: 'var(--color-danger)' }}>
                                        <LogOut className="w-4 h-4" /> Sign out
                                    </button>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>

            {/* Mobile Search */}
            {showSearch && (
                <div className="md:hidden px-4 pb-3 animate-slide-down border-b" style={{ borderColor: 'var(--color-border)', backgroundColor: 'var(--color-header-bg)' }}>
                    <SearchBar value={searchQuery} onChange={setSearchQuery} />
                </div>
            )}
        </header>
    );
}
