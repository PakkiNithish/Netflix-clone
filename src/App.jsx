import React, { useEffect, useState } from 'react'
import Home from "./Components/Home/Home";
import Login from "./Components/Login/Login"
import { Route, Routes, useNavigate } from 'react-router-dom';
import Player from './Components/Player/Player';
import { onAuthStateChanged } from 'firebase/auth';
import { auth } from './firebase';
import { ToastContainer, toast } from 'react-toastify';

const App = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);

  useEffect(() => {

        onAuthStateChanged(auth, async (user) => {
        if (user) {
          console.log("Successfully Logged in");
          navigate('/');
        } else {
          console.log("Logged out");
          navigate('/login');
        }
        setLoading(false);
    });
  }, []);
  return (
    <div>
      <ToastContainer theme='dark' />
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/login' element={<Login />} />
        <Route path='/player/:id' element={<Player />} />
      </Routes>
    </div>
  )
}

export default App