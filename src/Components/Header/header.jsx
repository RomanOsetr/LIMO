import '../../App.css';
import './header.css';

import LIMOLIGHT from '../../assets/LIMOLIGHT.jpg';

export default function Header() {

    return (
        <div className="header">
            <img src={LIMOLIGHT} alt="Logo" />
            <nav>
                <ul>
                    <li>Home</li>
                    <li>Shopping</li>
                    <li>Create Offer</li>
                    <li>Settings</li>
                    <input type="text" placeholder='Search...' />
                </ul>
            </nav>
            <button>My Account</button>
        </div>
    )
}