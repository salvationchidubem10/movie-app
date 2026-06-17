import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

export default function Login(){
    const navigate = useNavigate();
    const [isClicked, setIsClicked] = useState(false);
    const [message, setMessage] = useState('');
    const [error, setError] = useState('');
    const [userData, setUserData ] = useState({
        email:'',
        password:''
    });

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsClicked(true);
        try {
            const response = await fetch('http://localhost:5000/api/login', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(userData)
            });
            const data = await response.json();
            if (response.ok) {
                setMessage('Login successful');
                setInterval(() => {
                    navigate('/splash-screen');
                }, 5000); 
            } else {
                setError(data.message);
                navigate('/'); 
                setUserData({
                    email:'',
                    password:''
                }); 
                setIsClicked(false); 
                setError(''); // Stay on the login page
            }
            //console.log('Form submitted successfully:', data);
        } catch (error) {
            console.error('Error submitting form:', error);
        }
    }

    const handleChange = (e) => {
        const {name, value} = e.target;
        setUserData((prev) => {
            return {...prev, [name]:value};
        });
    }

    return (
        <div className='parent'>
            <form onSubmit={handleSubmit} className='child'>
                <h1>Welcome Back!</h1>
                <h2>Login</h2>
                <input 
                type="email" 
                name='email'
                value={userData.email}
                onChange={handleChange}
                placeholder='Email'
                required/>

                <input 
                type="password" 
                name='password'
                value={userData.password}
                onChange={handleChange}
                placeholder='Password'
                required/>
                <button type='submit' className='btn' >
                    {isClicked ?'Loading...' : 'Login'}
                </button>
                <div className='google'>
                    <p>Or SignIn with</p>
                    <button className='googleimg'>
                        <img src="./form-img.png" alt="google logs" />
                    </button>
                    <div className='link'>
                        <p>Don't have an account? <Link className='link' to="/register">Register</Link></p>
                    </div>
                </div>
                {message && <p style={{color: "green", backgroundColor: "lightgreen"}}>{message}</p>}
                {error && <p style={{color: "red", backgroundColor: "lightcoral"}}>{error}</p>}
            </form>
            
        </div>
    );
}