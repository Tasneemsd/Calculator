import React, { useState } from 'react'
import Login from './components/Login';
import { Routes, Route } from 'react-router-dom';
import Register from './components/Register';

const App = () => {

  const [userData, setUserData] = useState(null);


  const handleRegister = (data) => {
    setUserData(data);
  };
  return (


    <>



      <Routes>


        <Route path='/login' element={<Login />} />
        <Route path='/' element={<Register onRegister={handleRegister} />} />


      </Routes>






    </>
  )
}

export default App