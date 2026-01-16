import Dashboard from "./pages/Dashboard";
import { Route, Routes } from 'react-router-dom'
import Login from "./pages/Login"
import Signup from "./pages/Signup"

export default function App() {
  return (
    <>
    <Routes>
      <Route path='/' element={<Login/>} />
      <Route path="/signup" element={<Signup />} />
      <Route path='/dashboard' element={<Dashboard/>} />
    </Routes>
            
  </>
    
  );
}
