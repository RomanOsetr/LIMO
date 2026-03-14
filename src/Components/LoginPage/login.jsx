import './login.css';
import { Link } from 'react-router-dom';

export default function Login() {

    return (<div className="login-container">
        <h1>Login Page</h1>
        <div className='inputs'>
            <input type="text" placeholder='Username' />
            <input type="password" placeholder='Password' />
            <input type="password" placeholder='Re-enter Password' />
        </div>
        <button className='login-btn'>Login</button>
        <label className='label' htmlFor="">Don't have an account? <Link to="/register">Register</Link></label>
    </div>)
}