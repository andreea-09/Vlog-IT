import "./Profile.css"
import InputOMG from "./input/input.jsx"

import cerc from "../../assets/cerc_profil.png";
import camerap from "../../assets/camera_profil.png";


import { useState } from "react"
import { useNavigate } from "react-router-dom"

export default function ProfilePage() {

    // const [remembername, setRememberName] = useState();
    const navigate = useNavigate();

    return(
    <div className="profile-container">
        <div className="header-container">

            <div className="cerc-wrapper">
                <img src={cerc}/>
                <cam-img src={camerap}></cam-img>
            </div>
            {/* <div className="camera-profil-wrapper">
                <img src={camerap}/>
            </div> */}

            <p>numeblablabla</p>

             <div className="button-wrapper">
                <button
                    onClick={()=>{
                        // handlesignUp(remembername, rememberphone, remembermail, rememberpassword, rememberconfirmpass);
                        // console.log(remembername, ">>", rememberphone, ">>", remembermail, ">>", rememberpassword, ">>", rememberconfirmpass)
                        
                }}>
                    
                    Edit Profile
                </button>
            </div>

        </div>

        {/* <div className="button-wrapper">
                <button
                    onClick={()=>{
                        // handlesignUp(remembername, rememberphone, remembermail, rememberpassword, rememberconfirmpass);
                        // console.log(remembername, ">>", rememberphone, ">>", remembermail, ">>", rememberpassword, ">>", rememberconfirmpass)
                        
                }}>
                    
                    Sign Up
                </button>
        </div> */}

     </div>
    )

}