import React, { useState, useEffect } from 'react';
import { Clock, MapPin, Calendar, CheckCircle2, XCircle, MoreVertical, Coffee } from 'lucide-react';
import { format } from 'date-fns';
import Card, { StatCard } from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import Badge from '../../components/ui/Badge';
import { useToast } from '../../context/ToastContext';
import SortableTable from '../../components/ui/SortableTable';

const attendanceData = [
    { id: 1, date: '2026-02-12', checkIn: '09:00 AM', checkOut: '—', status: 'Present', hours: '4h 30m', location: 'Office' },
    { id: 2, date: '2026-02-11', checkIn: '09:15 AM', checkOut: '06:15 PM', status: 'Present', hours: '9h 00m', location: 'Remote' },
    { id: 3, date: '2026-02-10', checkIn: '08:55 AM', checkOut: '05:55 PM', status: 'Present', hours: '9h 00m', location: 'Office' },
    { id: 4, date: '2026-02-09', checkIn: '—', checkOut: '—', status: 'Absent', hours: '0h 00m', location: '—' },
    { id: 5, date: '2026-02-08', checkIn: '—', checkOut: '—', status: 'Weekend', hours: '—', location: '—' },
];

export default function Attendance() {
    const [data, setData] = useState(attendanceData);
    const [isCheckedIn, setIsCheckedIn] = useState(false);
    const [currentTime, setCurrentTime] = useState(new Date());
    const { toast } = useToast();

    useEffect(() => {
        const timer = setInterval(() => setCurrentTime(new Date()), 1000);
        return () => clearInterval(timer);
    }, []);

    const handleCheckInOut = () => {
        if (isCheckedIn) {
            toast.success('Successfully checked out at ' + format(new Date(), 'hh:mm a'));
            setIsCheckedIn(false);
        } else {
            toast.success('Successfully checked in at ' + format(new Date(), 'hh:mm a'));
            setIsCheckedIn(true);
        }
    };

    const columns = [
        { key: 'date', label: 'Date', sortable: true },
        {
            key: 'status', label: 'Status', render: (val) => (
                <Badge variant={val === 'Present' ? 'success' : val === 'Absent' ? 'danger' : 'default'}>{val}</Badge>
            )
        },
        { key: 'checkIn', label: 'Check In' },
        { key: 'checkOut', label: 'Check Out' },
        { key: 'hours', label: 'Total Hours' },
        {
            key: 'location', label: 'Location', render: (val) => (
                <div className="flex items-center gap-1.5 text-xs font-medium text-[var(--color-text-secondary)]">
                    {val !== '—' && <MapPin className="w-3 h-3" />} {val}
                </div>
            )
        },
    ];

    return (
        <div className="p-6 md:p-8 space-y-8 animate-fade-in">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div>
                    <h1 className="text-2xl font-bold tracking-tight" style={{ color: 'var(--color-text-primary)' }}>Attendance</h1>
                    <p className="text-sm mt-1" style={{ color: 'var(--color-text-secondary)' }}>Track your daily work hours and check-in history.</p>
                </div>
                <div className="flex items-center gap-3 px-4 py-2 rounded-xl border bg-[var(--color-surface)] shadow-sm">
                    <Clock className="w-4 h-4 text-[var(--color-accent)]" />
                    <span className="text-sm font-semibold tabular-nums" style={{ color: 'var(--color-text-primary)' }}>
                        {format(currentTime, 'EEEE, MMMM do, yyyy — hh:mm:ss a')}
                    </span>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Main Check-In Card */}
                <Card className="lg:col-span-1 flex flex-col items-center justify-center py-10 text-center relative overflow-hidden group">
                    <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-1000"
                        style={{ background: 'radial-gradient(circle at center, var(--color-accent-subtle) 0%, transparent 70%)' }} />

                    <div className="relative z-10 mb-6">
                        <button
                            onClick={handleCheckInOut}
                            className="w-48 h-48 rounded-full flex flex-col items-center justify-center gap-2 transition-all duration-500 shadow-xl hover:scale-105 active:scale-95"
                            style={{
                                background: isCheckedIn
                                    ? 'white'
                                    : 'linear-gradient(135deg, var(--color-accent) 0%, var(--color-accent-hover) 100%)',
                                boxShadow: isCheckedIn ? '0 0 0 8px var(--color-danger-subtle)' : '0 10px 40px -10px var(--color-accent-hover)',
                                border: isCheckedIn ? '4px solid var(--color-danger)' : 'none'
                            }}
                        >
                            {isCheckedIn ? (
                                <>
                                    <Coffee className="w-10 h-10 text-[var(--color-danger)]" />
                                    <span className="text-lg font-bold text-[var(--color-danger)]">Check Out</span>
                                </>
                            ) : (
                                <>
                                    <MapPin className="w-10 h-10 text-white fill-white/20" />
                                    <span className="text-lg font-bold text-white">Check In</span>
                                </>
                            )}
                        </button>
                    </div>

                    <div className="relative z-10 space-y-1">
                        <p className="text-sm font-medium" style={{ color: 'var(--color-text-secondary)' }}>
                            Current Status: <span className={isCheckedIn ? 'text-green-600' : 'text-gray-500'}>{isCheckedIn ? 'Working' : 'Not Checked In'}</span>
                        </p>
                        <p className="text-xs" style={{ color: 'var(--color-text-muted)' }}>
                            Working from: <span className="font-semibold">Hyderabad Office</span>
                        </p>
                    </div>
                </Card>

                {/* Stats Grid */}
                <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <StatCard title="This Week" value="32h 45m" change="+12%" icon={Clock} />
                    <StatCard title="On-Time Arrival" value="92%" change="+5%" icon={CheckCircle2} accentColor="var(--color-success)" />
                    <StatCard title="Avg. Work Hrs" value="8h 15m" icon={Calendar} accentColor="var(--color-warning)" />
                    <StatCard title="Leaves Taken" value="2 Days" icon={XCircle} accentColor="var(--color-danger)" />
                </div>
            </div>

            <Card title="Attendance History" noPadding>
                <SortableTable columns={columns} data={data} />
            </Card>
        </div>
    );
}
