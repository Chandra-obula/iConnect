import React, { createContext, useContext, useState } from 'react';

const AuthContext = createContext(null);

// Mock user data simulating Cognito JWT decoded payload
const mockUser = {
    user_id: 'u-001-priya-sharma',
    display_name: 'Priya Sharma',
    email: 'priya.sharma@company.com',
    department_name: 'Engineering',
    designation: 'Senior Engineer',
    employee_id: 'EMP-2024-0042',
    location: 'Hyderabad, India',
    manager: 'Rajesh Kumar',
    avatar: null,
    role: 'IC.Admin',
    scopes: [
        'ic.attendance.write', 'ic.attendance.read',
        'ic.announcements.read', 'ic.announcements.publish',
        'ic.kb.read', 'ic.kb.article.manage',
        'ic.blogs.read', 'ic.blogs.write',
        'ic.surveys.respond', 'ic.surveys.author',
        'ic.news.read', 'ic.notifications.read',
        'ic.admin',
    ],
    tenant_id: 't-001',
};

export function AuthProvider({ children }) {
    const [user] = useState(mockUser);
    const [isAuthenticated] = useState(true);

    const hasScope = (scope) => user?.scopes?.includes(scope) ?? false;
    const hasAnyScope = (...scopes) => scopes.some(s => hasScope(s));

    const value = {
        user,
        isAuthenticated,
        hasScope,
        hasAnyScope,
        logout: () => console.log('Logout triggered'),
    };

    return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
    const ctx = useContext(AuthContext);
    if (!ctx) throw new Error('useAuth must be used within AuthProvider');
    return ctx;
}
