import React from 'react';
import Sidebar from './Sidebar';
import Navbar from './Navbar';
import AuthGuard from './AuthGuard';

const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    return (
        <AuthGuard>
            <div className="d-flex">
                <Sidebar />
                <div className="flex-grow-1">
                    <Navbar />
                    <main className="container mt-4">
                        {children}
                    </main>
                </div>
            </div>
        </AuthGuard>
    );
};

export default Layout;