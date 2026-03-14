import { Routes, Route } from 'react-router-dom';
import './App.css'

import Home from './Pages/Home';
import Shopping from './Pages/Shopping';
import CreateOffer from './Pages/CreateOffer';
import Settings from './Pages/Settings';
import MyAccount from './Pages/MyAccount';
import Login from './Components/LoginPage/login';
import Register from './Components/Register/register';

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/shopping" element={<Shopping />} />
      <Route path="/create-offer" element={<CreateOffer />} />
      <Route path="/settings" element={<Settings />} />
      <Route path="/my-account" element={<MyAccount />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
    </Routes>
  )
}

export default App
