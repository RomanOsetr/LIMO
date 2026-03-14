import '../../App.css';
import './header.css';
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

import LIMODARK from '../../assets/LIMODARK.jpg';
import LIMOLIGHT from '../../assets/LIMOLIGHT.jpg';

export default function Header() {
    const [theme, setTheme] = useState(
        document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light'
    );

    useEffect(() => {
        const handleThemeChange = (event) => {
            const nextTheme = event?.detail?.theme === 'dark' ? 'dark' : 'light';
            setTheme(nextTheme);
        };

        const handleStorageChange = (event) => {
            if (event.key !== 'theme') return;
            setTheme(event.newValue === 'dark' ? 'dark' : 'light');
        };

        window.addEventListener('themechange', handleThemeChange);
        window.addEventListener('storage', handleStorageChange);

        return () => {
            window.removeEventListener('themechange', handleThemeChange);
            window.removeEventListener('storage', handleStorageChange);
        };
    }, []);

    return (
        <div className="header">
            <img src={theme === 'dark' ? LIMODARK : LIMOLIGHT} alt="LIMO logo" />
            <nav>
                <ul>
                    <li><Link to="/">Home</Link></li>
                    <li><Link to="/shopping">Shopping</Link></li>
                    <li><Link to="/create-offer">Create Offer</Link></li>
                    <li><Link to="/settings">Settings</Link></li>
                    <input type="text" placeholder='Search...' />
                </ul>
            </nav>
            <Link to="/login" className="account-btn">My Account</Link>
        </div>
    )
}
