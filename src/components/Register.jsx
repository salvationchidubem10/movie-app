import { useState } from 'react';
import { Link,  useNavigate } from 'react-router-dom';

export default function Register() {
    const [message, setMessage] = useState('');
    const [error, setError] = useState('');
    const navigate = useNavigate();
    const [userData, setUserData] = useState({
        fName: '',
        lName: '',
        phone: '',
        email: '',
        password: ''
    });

    const handleSubmit = async (e) => {
        e.preventDefault();
        // Handle form submission logic here
        try {
            const response =await fetch('http://localhost:5000/api/register', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(userData)
            });
            const data = await response.json();
            if (response.ok) {
                setMessage('Registration successful');
                navigate('/'); // Redirect to login page after successful registration
            } else {
                navigate('/');
                setUserData({
                    fName:'',
                    lName:'',
                    email:'',
                    phone:'',
                    password:''
                }); 
                setError(data.message);
                setMessage('');
            }
            console.log('Form submitted successfully:', data);
        } catch (error) {
            console.error('Error submitting form:', error);
        }
    };

    return(
        <div className='parent'>
            
            <div className='child'>
                <h1>Welcome!</h1>
                <h2>Create Account</h2>
                <form onSubmit={handleSubmit}>
                    <div className='form-bg'>
                        <input className='fname' 
                        name='fName' 
                        value={userData.fName} 
                        onChange={(e) => setUserData({...userData, fName: e.target.value})} 
                        type="text" 
                        placeholder="First Name" required/>

                        <input className='lname' 
                        name='lName' 
                        value={userData.lName}
                        onChange={(e) => setUserData({...userData, lName: e.target.value})} 
                        type="text" 
                        placeholder="Last Name" required/>

                        <input className='phone' 
                        name='phone' 
                        value={userData.phone} 
                        onChange={(e) => setUserData({...userData, phone: e.target.value})} 
                        type="text" 
                        placeholder="Phone Number" required/>

                        <input className='email' 
                        name='email' 
                        value={userData.email} 
                        onChange={(e) => setUserData({...userData, email: e.target.value})} 
                        type="email" 
                        placeholder="Email" required/>

                        <input className='password' 
                        name='password' 
                        value={userData.password} 
                        onChange={(e) => setUserData({...userData, password: e.target.value})} 
                        type="password" 
                        placeholder="Password" required/>    

                        <button className='btn' type="submit">Create account</button>
                    </div>
                    <div className='google'>
                        <p>Or SignIn with</p>
                        <button className='googleimg'>
                            <img src="./form-img.png" alt="google logs" />
                        </button>
                        <div className='link'>
                        <p>Already have an account? <Link className='link' to="/login">Login</Link></p>

                        {message && <p style={{color: "green", backgroundColor: "lightgreen"}}>{message}</p>}
                        {error && <p style={{color: "red", backgroundColor: "lightcoral"}}>{error}</p>}
                    </div>
                    </div>
                </form>
            </div>
        </div>
    );
}