import React, { useState } from 'react';
import { User, Mail, Building2, MapPin, Phone, Shield, Bell, BellOff, Briefcase, ExternalLink, Clock, Camera, Users } from 'lucide-react';
import Card from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import Badge from '../../components/ui/Badge';
import Avatar from '../../components/ui/Avatar';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';

export default function Profile() {
    const { user } = useAuth();
    const { toast } = useToast();
    const [tab, setTab] = useState('profile');

    const prefs = [
        { key: 'announcements', label: 'Announcements', desc: 'New updates, policies, and events', email: true, inApp: true },
        { key: 'surveys', label: 'Surveys & Feedback', desc: 'Participate in company decisions', email: true, inApp: true },
        { key: 'approvals', label: 'Approval Requests', desc: 'Leave, expense, and trip approvals', email: true, inApp: true },
        { key: 'system', label: 'System Alerts', desc: 'Security, maintenance, and IT updates', email: true, inApp: true },
    ];

    return (
        <div className="p-6 md:p-8 space-y-8 animate-fade-in max-w-5xl mx-auto">
            {/* Visual Header */}
            <div className="relative rounded-2xl overflow-hidden shadow-lg">
                <div className="h-40 bg-gradient-to-r from-blue-600 to-indigo-600 relative">
                    <div className="absolute inset-0 bg-black/10"></div>
                    <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-black/20 to-transparent"></div>
                </div>

                <div className="px-8 pb-8 bg-[var(--color-surface)] relative">
                    <div className="flex flex-col md:flex-row items-end -mt-12 gap-6 relative z-10">
                        <div className="relative group">
                            <Avatar name={user.display_name} size="xl" className="border-4 border-[var(--color-surface)] shadow-md text-3xl" />
                            <button className="absolute bottom-0 right-0 p-2 rounded-full bg-[var(--color-surface)] shadow-sm border border-[var(--color-border)] text-[var(--color-text-secondary)] opacity-0 group-hover:opacity-100 transition-opacity translate-y-2 group-hover:translate-y-0">
                                <Camera className="w-4 h-4" />
                            </button>
                        </div>

                        <div className="flex-1 space-y-1 mb-2">
                            <h1 className="text-3xl font-bold" style={{ color: 'var(--color-text-primary)' }}>{user.display_name}</h1>
                            <p className="font-medium flex items-center gap-2" style={{ color: 'var(--color-text-secondary)' }}>
                                {user.designation} • {user.department_name}
                            </p>
                        </div>

                        <div className="flex gap-3 mb-2">
                            <Button variant="outline" className="gap-2">Edit Profile</Button>
                        </div>
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Sidebar */}
                <div className="lg:col-span-1 space-y-6">
                    <Card title="Quick Actions">
                        <div className="grid gap-2">
                            {['Change Password', 'Update Emergency Contact', 'Download Payslip', 'Request Leave'].map(action => (
                                <button key={action} className="w-full text-left px-4 py-2 rounded-lg text-sm font-medium transition-colors hover:bg-[var(--color-sidebar-hover)] flex items-center justify-between group" style={{ color: 'var(--color-text-secondary)' }}>
                                    {action} <ExternalLink className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition-opacity" />
                                </button>
                            ))}
                        </div>
                    </Card>

                    <Card title="Connected Apps">
                        <div className="space-y-4">
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 rounded-lg bg-emerald-100 text-emerald-600 flex items-center justify-center shrink-0">
                                    <Briefcase className="w-5 h-5" />
                                </div>
                                <div className="flex-1">
                                    <h4 className="text-sm font-semibold" style={{ color: 'var(--color-text-primary)' }}>iPersonnel</h4>
                                    <p className="text-xs" style={{ color: 'var(--color-text-muted)' }}>HR Management System</p>
                                </div>
                                <ExternalLink className="w-4 h-4 text-[var(--color-text-muted)] hover:text-[var(--color-accent)] cursor-pointer" />
                            </div>
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 rounded-lg bg-orange-100 text-orange-600 flex items-center justify-center shrink-0">
                                    <Clock className="w-5 h-5" />
                                </div>
                                <div className="flex-1">
                                    <h4 className="text-sm font-semibold" style={{ color: 'var(--color-text-primary)' }}>iTimeGov</h4>
                                    <p className="text-xs" style={{ color: 'var(--color-text-muted)' }}>Time & Attendance</p>
                                </div>
                                <ExternalLink className="w-4 h-4 text-[var(--color-text-muted)] hover:text-[var(--color-accent)] cursor-pointer" />
                            </div>
                        </div>
                    </Card>
                </div>

                {/* Main Content */}
                <div className="lg:col-span-2 space-y-6">
                    <Card title="Contact Information">
                        <div className="grid md:grid-cols-2 gap-6">
                            {[
                                { label: 'Email Address', value: user.email, icon: Mail },
                                { label: 'Display Name', value: user.display_name, icon: User },
                                { label: 'Role', value: user.role, icon: Shield },
                                { label: 'Location', value: user.location, icon: MapPin },
                                { label: 'Employee ID', value: user.employee_id, icon: User },
                                { label: 'Manager', value: user.manager, icon: Users },
                            ].map(field => (
                                <div key={field.label} className="group">
                                    <label className="text-xs font-semibold uppercase tracking-wider mb-1 flex items-center gap-1.5" style={{ color: 'var(--color-text-secondary)' }}>
                                        <field.icon className="w-3.5 h-3.5 opacity-70" /> {field.label}
                                    </label>
                                    <p className="text-sm font-medium py-2 border-b border-[var(--color-border)] group-hover:border-[var(--color-accent)] transition-colors" style={{ color: 'var(--color-text-primary)' }}>
                                        {field.value}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </Card>

                    <Card title="Notification Preferences">
                        <div className="space-y-4">
                            <div className="grid grid-cols-8 gap-4 pb-2 border-b border-[var(--color-border)] text-xs font-medium uppercase tracking-wider text-[var(--color-text-secondary)]">
                                <div className="col-span-4">Category</div>
                                <div className="col-span-2 text-center">Email</div>
                                <div className="col-span-2 text-center">In-App</div>
                            </div>
                            {prefs.map(p => (
                                <div key={p.key} className="grid grid-cols-8 gap-4 items-center hover:bg-[var(--color-sidebar-hover)] px-2 -mx-2 py-2 rounded-lg transition-colors">
                                    <div className="col-span-4">
                                        <p className="text-sm font-medium" style={{ color: 'var(--color-text-primary)' }}>{p.label}</p>
                                        <p className="text-xs" style={{ color: 'var(--color-text-muted)' }}>{p.desc}</p>
                                    </div>
                                    <div className="col-span-2 flex justify-center">
                                        <input type="checkbox" defaultChecked={p.email} className="w-4 h-4 rounded border-gray-300 text-[var(--color-accent)] focus:ring-[var(--color-accent)]" />
                                    </div>
                                    <div className="col-span-2 flex justify-center">
                                        <input type="checkbox" defaultChecked={p.inApp} className="w-4 h-4 rounded border-gray-300 text-[var(--color-accent)] focus:ring-[var(--color-accent)]" />
                                    </div>
                                </div>
                            ))}
                            <div className="flex justify-end pt-4">
                                <Button onClick={() => toast.success('Preferences saved!')}>Save Changes</Button>
                            </div>
                        </div>
                    </Card>
                </div>
            </div>
        </div>
    );
}
