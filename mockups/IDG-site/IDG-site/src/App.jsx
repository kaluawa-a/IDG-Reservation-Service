import { HashRouter as Router, Routes, Route } from "react-router-dom";
import Admin from './Admin.jsx'
import Login from './Login.jsx'
import Guest from './Guest.jsx'


function App() {

    return(
        <Router>
            <Routes>
                <Route path='/' element={<Login/>}/>
                <Route path='/Admin' element={<Admin/>}/>
                <Route path='/Guest' element={<Guest/>}/>
            </Routes>
        </Router>
    )

}

export default App