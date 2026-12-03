import { useState } from 'react'
import './App.css'
import SignUpPage from './pages/sign-up/SignUp.jsx'
import BaraSus from './pages/sign-up/input2/bara.jsx'
import pisuImage from "./assets/pisu.png";
import cameraImage from "./assets/camera.png";
import broasteImage from "./assets/broaste.png";

function App() {

  return (
    <div className="container">
      <BaraSus />

      <div className="content-wrapper">


        <SignUpPage />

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
