import './Settings.css';

export default function Settings() {
    const toggleTheme = () => {
        const root = document.documentElement;
        const currentTheme = root.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
        const nextTheme = currentTheme === 'dark' ? 'light' : 'dark';

        if (nextTheme === 'light') {
            root.removeAttribute('data-theme');
            localStorage.setItem('theme', 'light');
            window.dispatchEvent(new CustomEvent('themechange', { detail: { theme: 'light' } }));
            return;
        }

        root.setAttribute('data-theme', 'dark');
        localStorage.setItem('theme', 'dark');
        window.dispatchEvent(new CustomEvent('themechange', { detail: { theme: 'dark' } }));
    };

    return (
        <div className="settings-page">
            <div className="settings-box">
                <h2>Appearance</h2>
                <p>Switch between the light and dark theme.</p>
                <button onClick={toggleTheme}>Change Theme</button>
            </div>
        </div>
    )
}
