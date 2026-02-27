/*import { StrictMode } from 'react'
import {createRoot} from 'react-dom/client'
import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './index.css'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
  )

*/
//just need 2 save

// This is the old version in case que 'je chie dans la pelle'
import { StrictMode } from 'react'
import {createRoot} from 'react-dom/client'
import './index.css'
import Admin from './Admin.jsx'
import Login from './Login.jsx'
import InputBar from './Guest.jsx'
import App from './App.jsx'


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App /> 
  </StrictMode>
)
  
