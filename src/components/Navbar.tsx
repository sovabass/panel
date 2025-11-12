'use client';

import React from 'react';
import { Navbar as BSNavbar, Nav, Container, Button } from 'react-bootstrap';
import { useRouter } from 'next/navigation';
import { useAppSelector, useAppDispatch } from '@/store/hooks';
import { logout } from '@/store/slices/authSlice';

const Navbar: React.FC = () => {
    const router = useRouter();
    const dispatch = useAppDispatch();
    const { user, isAuthenticated } = useAppSelector((state) => state.auth);

    const handleLogout = () => {
        dispatch(logout());
        router.push('/login');
    };

    return (
        <BSNavbar bg="dark" variant="dark" expand="lg" className="shadow-sm">
            <Container fluid>
                <BSNavbar.Brand href="/dashboard">Admin Panel</BSNavbar.Brand>
                <BSNavbar.Toggle aria-controls="navbar-nav" />
                <BSNavbar.Collapse id="navbar-nav">
                    <Nav className="ms-auto align-items-center">
                        {isAuthenticated && user && (
                            <>
                                <Nav.Item className="text-light me-3">
                                    <small>Dobrodošao, {user.name}</small>
                                </Nav.Item>
                                <Button variant="outline-light" size="sm" onClick={handleLogout}>
                                    Logout
                                </Button>
                            </>
                        )}
                    </Nav>
                </BSNavbar.Collapse>
            </Container>
        </BSNavbar>
    );
};

export default Navbar;