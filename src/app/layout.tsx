'use client';

import React from 'react';
import { usePathname } from 'next/navigation';
import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';
import AuthGuard from '../components/AuthGuard';
import { StoreProvider } from '../store/StoreProvider';
import 'bootstrap/dist/css/bootstrap.min.css';

const Layout = ({ children }: { children: React.ReactNode }) => {
    const pathname = usePathname();
    const isLoginPage = pathname === '/login';

    // Ako je login stranica, ne prikazuj Sidebar i Navbar
    if (isLoginPage) {
        return <>{children}</>;
    }

    // Za sve ostale stranice, primeni AuthGuard
    return (
        <AuthGuard>
            <div className="d-flex">
                <Sidebar />
                <div className="flex-grow-1">
                    <Navbar />
                    <main className="container-fluid p-4">
                        {children}
                    </main>
                </div>
            </div>
        </AuthGuard>
    );
};

const RootLayout = ({ children }: { children: React.ReactNode }) => {
    return (
        <html lang="sr">
            <head>
                <title>Admin Panel</title>
            </head>
            <body>
                <StoreProvider>
                    <Layout>{children}</Layout>
                </StoreProvider>
            </body>
        </html>
    );
};

export default RootLayout;