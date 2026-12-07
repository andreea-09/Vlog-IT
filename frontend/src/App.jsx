import { useState } from 'react'
import './App.css'

import SignUpPage from './pages/sign-up/SignUp.jsx'
import ForgotPassword from './pages/forgot-password/Forgot.jsx'
import LoginPage from './pages/login-page/Login.jsx'
import ProfilePage from './pages/profile-page/Profile.jsx'

import BaraSus from './pages/sign-up/input2/bara.jsx'
import BaraSusLogin from './pages/login-page/input2/bara1.jsx'
import BaraSusForgot from './pages/forgot-password/input2/bara2.jsx'
import BaraSusProfile from './pages/profile-page/input2/bara3.jsx'

import pisuImage from "./assets/pisu.png";
import cameraImage from "./assets/camera.png";
import broasteImage from "./assets/broaste.png";
import { Routes, Route } from "react-router-dom"
import Login from './pages/login-page/Login.jsx'
import Forgot from './pages/forgot-password/Forgot.jsx'

function App() {

  return (
    <div className="container">
      <Routes>
          <Route path="/forgot-password" element={ <BaraSusForgot /> } />
          <Route path="/" element={ <BaraSus /> } />
          <Route path="/login-page" element={ <BaraSusLogin /> } />
          <Route path="/profile-page" element={ <BaraSusProfile /> } />
        </Routes>

      <div className="content-wrapper">

        <Routes>
          <Route path="/" element={ <SignUpPage /> } />
          <Route path="/forgot-password" element={ <ForgotPassword /> } />
          <Route path="/login-page" element={ <LoginPage /> } />
          <Route path="/profile-page" element={ <ProfilePage /> } />
        </Routes>

        <div className="pisu-wrapper">
                  <img src={pisuImage}/>
                </div>
        <div className="camera-wrapper">
                  <img src={cameraImage}/>
                </div>
        <div className="broaste-wrapper">
                  <img src={broasteImage}/>
                </div>

      </div>

      {/* <BaraJos />*/ }
    </div>
  )

}

export default App
