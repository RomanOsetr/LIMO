import './login.css';

export default function Login() {

    return (<div className="login-container">
        <h1>Login Page</h1>
        <div className='inputs'>
            <input type="text" placeholder='Username' />
            <input type="password" placeholder='Password' />
            <input type="text" placeholder='Re-enter Password' />
        </div>
        <button className='login-btn'>Login</button>
        <label className='label' htmlFor="">Don't have an account? <a href="/register">Register</a></label>
    </div>)
}