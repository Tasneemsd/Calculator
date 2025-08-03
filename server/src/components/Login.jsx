import React, { useState } from 'react';
import './../Css/Login.css';
import { FaUser, FaLock, FaSignInAlt } from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const Login = () => {
  const navigate = useNavigate();
  const [credentials, setCredentials] = useState({ username: '', password: '' });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setCredentials(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post(
        "https://learnfinity-gcyw.onrender.com/login", 
        credentials,
        { withCredentials: true }
      );

      console.log('Login response:', response.data);
      localStorage.setItem('user', JSON.stringify(response.data));

      navigate('/home', {
        state: {
          name: response.data.name,
          image: response.data.profileImage,
        },
      });
    } catch (err) {
      const message = err.response?.data?.error || 'Login failed. Please try again.';
      console.error('Login error:', message);
      alert(message);
    }
  };

  return (
    <div className='whole'>
      <div className='child1'>
        <img
          src='https://financialit.net/sites/default/files/4.17.2019_wordpress.jpg'
          width="450px"
          height="500px"
          alt="Login Visual"
        />
      </div>

      <div className='login'>
        <form onSubmit={handleSubmit}>
          <h4 className='learnfinity-logo'>Welcome back !</h4>

          <div className="icon-input">
            <FaUser className="icon" />
            <input
              type="text"
              name="username"
              value={credentials.username}
              onChange={handleChange}
              required
              className='inp'
              placeholder='Your username ...'
              autoComplete="username"
            />
          </div>

          <div className="icon-input">
            <FaLock className="icon" />
            <input
              type="password"
              name="password"
              value={credentials.password}
              onChange={handleChange}
              required
              className='inp'
              placeholder='Your Password ...'
              autoComplete="current-password"
            />
          </div>

          <button type="submit" className='but'>
            <FaSignInAlt style={{ marginRight: '8px' }} />
            Login
          </button>

          <br />
          <label>Need to Register?</label>
          <button
            type="button"
            className='but1'
            onClick={() => navigate('/register')}
          >
            Register
          </button>
        </form>
      </div>
    </div>
  );
};

export default Login;
