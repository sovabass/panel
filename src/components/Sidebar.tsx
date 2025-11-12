'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Nav } from 'react-bootstrap';

const Sidebar = () => {
    const pathname = usePathname();

    const menuItems = [
        { name: 'Dashboard s', path: '/dashboard', icon: '📊' },
        { name: 'Tabele', path: '/tables', icon: '📋' },
        { name: 'Podešavanja', path: '/settings', icon: '⚙️' },
    ];

    return (
        <div className="bg-dark text-white vh-100 p-3" style={{ width: '250px', position: 'sticky', top: 0 }}>
            <h4 className="text-center mb-4 pb-3 border-bottom">Admin Panel</h4>
            <Nav className="flex-column">
                {menuItems.map((item) => (
                    <Link 
                        key={item.name} 
                        href={item.path} 
                        className={`nav-link text-white mb-2 rounded ${pathname === item.path ? 'bg-primary' : ''}`}
                        style={{ textDecoration: 'none' }}
                    >
                        <span className="me-2">{item.icon}</span>
                        {item.name}
                    </Link>
                ))}
            </Nav>
        </div>
    );
};

export default Sidebar;