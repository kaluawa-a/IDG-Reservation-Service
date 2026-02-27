import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useNavigate } from 'react-router-dom'
import './Login.css'


import admin_profile from './assets/admin_profile.png'
import logo_idg from './assets/logo_idg.png'
import logo_email from './assets/email.svg'
import logo_profile from './assets/profile.svg'

function Login() {

  const [User, setUser] = useState('');
  const navigate = useNavigate();

  const handleLogin = () => {
    if (User.trim().toLowerCase() === 'yann'){
    navigate('/Admin')
    } else {
      navigate('/guest')
    }
  }
   
   
  

  return (
    
    /* Everything is fitted inside one function */
    <div className='LoginContainer'>
      
      {/* IDG LOGO */}
            <img
                src="/logo_idg.png"
                alt="Logo"
                className="corner-logo"
            />

      {/* Header section for Title */}
      <div className='header'>
        {/* <img src={admin_profile} alt=""/> */}
        <div className='text'> Login</div>
        <div className='underline'></div>
      </div>

      {/* All Inputs */}    
      <div className='inputs'>
        <div className='input'>
          <img src={logo_profile} width={60} height={60} alt="" />
          <input onChange={(e)=>setUser(e.target.value)} value={User} type='text' placeholder='Name'/>
        </div>
        <div className='input'>
          <img src={logo_email} width={60} height={60} alt="" />
          <input type='email' placeholder='Email' />
        </div>
      </div>

      {/* Login Button */}
      <div className='SubmitContainer'>
        <button onClick={handleLogin}>
          Login
        </button>
      </div>
      
       TESTING SECTION
     <div className='TestingContainer'>
        <div>Testing</div>
        <Link to='./Guest.jsx'>Guest Page</Link>
        <div></div>
        <Link to='./Admin.jsx'>Admin Page</Link>
      </div>
      

    </div> 
    

  )


}

export default Login 
