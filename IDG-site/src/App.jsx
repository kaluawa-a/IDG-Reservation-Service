import { HashRouter as Router, Routes, Route } from "react-router-dom";
import Admin from './Admin.jsx'
import Login from './Login.jsx'
import Guest from './Guest.jsx'
import Tool from './components/Tool.jsx';
import History from './History.jsx'
import Completed from './Completed.jsx'

/**
 * Main App Component - Sets up routing for the entire application
 * Uses HashRouter for client-side routing with URL hash fragments
 */
function App() {

    return(
        <Router>
            <Routes>
                {/* Guest page - Landing page with tool inventory and request functionality */}
                <Route path='/' element={<Guest/>}/>
                
                {/* Admin dashboard - Full access to manage tools, approve/deny requests */}
                <Route path='/Admin' element={<Admin/>}/>
                
                {/* Login page - Authentication for admin access */}
                <Route path='/Login' element={<Login/>}/>
                
                {/* Tool creation page - Admin can add new tools to inventory */}
                <Route path='/create' element={<Tool/>}/>
                
                {/* Tool editing page - Admin can modify existing tool details */}
                <Route path ='/edit/:id' element={<Tool/>}/>
                
                {/* History page - View all tool request history */}
                <Route path='/History' element={<History/>}/>
                
                {/* Completed requests page - View fulfilled tool requests */}
                <Route path='/Completed' element={<Completed/>}/>
            </Routes>
        </Router>
    )

}

export default App
