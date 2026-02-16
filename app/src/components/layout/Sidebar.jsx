import React from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import {
    LayoutDashboard, Clock, Megaphone, BookOpen, PenLine,
    ClipboardList, BarChart3, Newspaper, Settings, X, Zap,
    ChevronLeft, Vote
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

const navItems = [
    { label: 'Dashboard', icon: LayoutDashboard, to: '/' },
    { label: 'Attendance', icon: Clock, to: '/attendance' },
    { label: 'Announcements', icon: Megaphone, to: '/announcements' },
    { label: 'Knowledge Base', icon: BookOpen, to: '/knowledge-base' },
    { label: 'Blogs', icon: PenLine, to: '/blogs' },
    { label: 'Surveys', icon: ClipboardList, to: '/surveys' },
    { label: 'Polls', icon: Vote, to: '/polls' },
    { label: 'News Feed', icon: Newspaper, to: '/news' },
    { type: 'divider' },
    { label: 'Admin Center', icon: Settings, to: '/admin', scope: 'ic.admin' },
];

export default function Sidebar({ open, onClose, collapsed, onToggleCollapse }) {
    const { hasScope } = useAuth();
    const location = useLocation();

    return (
        <>
            {/* Mobile overlay */}
            {open && (
                <div
                    className="fixed inset-0 z-40 lg:hidden animate-fade-in"
                    style={{ backgroundColor: 'var(--color-overlay)', backdropFilter: 'blur(4px)' }}
                    onClick={onClose}
                />
            )}

            <aside
                className={`
          fixed inset-y-0 left-0 z-50 flex flex-col transition-all duration-300 ease-in-out
          lg:static lg:translate-x-0
          ${open ? 'translate-x-0' : '-translate-x-full'}
          ${collapsed ? 'w-[72px]' : 'w-64'}
        `}
                style={{
                    backgroundColor: 'var(--color-sidebar-bg)',
                    borderRight: '1px solid var(--color-border)',
                }}
            >
                {/* Logo */}
                <div className={`flex items-center h-16 shrink-0 transition-opacity duration-300 ${collapsed ? 'justify-center px-2' : 'px-6 justify-between'}`}
                    style={{ borderBottom: '1px solid var(--color-border)' }}>
                    {!collapsed && (
                        <div className="flex items-center gap-2.5">
                            <div className="w-8 h-8 rounded-xl flex items-center justify-center shadow-lg shadow-primary-500/20"
                                style={{ background: 'linear-gradient(135deg, var(--color-accent) 0%, var(--color-accent-hover) 100%)' }}>
                                <Zap className="w-4 h-4 text-white fill-white" />
                            </div>
                            <span className="text-lg font-bold tracking-tight" style={{ color: 'var(--color-text-primary)' }}>iConnect</span>
                        </div>
                    )}
                    {collapsed && (
                        <div className="w-9 h-9 rounded-xl flex items-center justify-center shadow-lg shadow-primary-500/20"
                            style={{ background: 'linear-gradient(135deg, var(--color-accent) 0%, var(--color-accent-hover) 100%)' }}>
                            <Zap className="w-5 h-5 text-white fill-white" />
                        </div>
                    )}
                    <button
                        onClick={onClose}
                        className="lg:hidden p-1.5 rounded-lg transition-colors"
                        style={{ color: 'var(--color-text-muted)' }}
                    >
                        <X className="w-5 h-5" />
                    </button>
                </div>

                {/* Navigation */}
                <nav className="flex-1 overflow-y-auto py-6 px-3 space-y-1">
                    {navItems.map((item, idx) => {
                        if (item.type === 'divider') {
                            return <div key={idx} className="my-4 mx-2 border-t" style={{ borderColor: 'var(--color-border)' }} />;
                        }
                        if (item.scope && !hasScope(item.scope)) return null;

                        const Icon = item.icon;
                        const isActive = item.to === '/' ? location.pathname === '/' : location.pathname.startsWith(item.to);

                        return (
                            <NavLink
                                key={item.to}
                                to={item.to}
                                onClick={onClose}
                                className={`
                  flex items-center gap-3 px-3 py-2 rounded-lg text-[13px] font-medium transition-all duration-200 group
                  ${collapsed ? 'justify-center' : ''}
                `}
                                style={({ isActive }) => ({
                                    backgroundColor: isActive ? 'var(--color-sidebar-active)' : 'transparent',
                                    color: isActive ? 'var(--color-sidebar-active-text)' : 'var(--color-text-secondary)',
                                })}
                                title={collapsed ? item.label : undefined}
                            >
                                {({ isActive }) => (
                                    <>
                                        <Icon className={`w-[18px] h-[18px] shrink-0 transition-colors ${isActive ? 'fill-current opacity-100' : 'opacity-80 group-hover:text-[var(--color-text-primary)]'}`} />
                                        {!collapsed && <span className="truncate">{item.label}</span>}
                                        {isActive && !collapsed && (
                                            <div className="ml-auto w-1.5 h-1.5 rounded-full" style={{ backgroundColor: 'var(--color-accent)' }} />
                                        )}
                                    </>
                                )}
                            </NavLink>
                        );
                    })}
                </nav>

                {/* Collapse toggle (desktop only) */}
                <div className="hidden lg:flex items-center justify-center py-4 border-t" style={{ borderColor: 'var(--color-border)' }}>
                    <button
                        onClick={onToggleCollapse}
                        className="p-2 rounded-lg transition-all hover:bg-[var(--color-sidebar-hover)]"
                        style={{ color: 'var(--color-text-muted)' }}
                        aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
                    >
                        <ChevronLeft className={`w-4 h-4 transition-transform duration-300 ${collapsed ? 'rotate-180' : ''}`} />
                    </button>
                </div>
            </aside>
        </>
    );
}
