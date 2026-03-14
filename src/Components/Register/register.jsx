import './register.css';
import { Link } from 'react-router-dom';

export default function Register() {
    return (<div className="register-container">
        <h1>Register Page</h1>
        <div className='inputs'>
            <input type="text" placeholder='Username' />
            <input type="email" placeholder='Email Address' />
            <input type="password" placeholder='Password' />
            <input type="password" placeholder='Re-enter Password' />
            
        </div>
        <button className='register-btn'>Create Account</button>
        <label className='label' htmlFor="">Already have an account? <Link to="/login">Login</Link></label>
    </div>) 
}
