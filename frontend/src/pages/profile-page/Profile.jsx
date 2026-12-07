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
                <img className="cerc-img" src={cerc} />
                <img className="cam-img" src={camerap} />
            </div>

            <div className= "nume-container">
                <div className="nume-wrapper">
                    <p>numeBlablabla</p>
                </div>

                <div className="sub-container">
                    <div className="sub-wrapper">
                        <p>Subscribers : 67676767</p>
                    </div>
                    <button className="button-wrapper">
                        Edit Profile
                    </button>
                </div>
            </div>

        </div>
        <div className="myvlogs-container">
            <div className="post-filter">
                <button className="profile-btn">Create Post</button>
                <p className="myvlogs-title">My Vlogs</p>
                <button className="profile-btn">Filters</button>
            </div>

            <div className="vloguri">
                <div className="vlog-card">
                    <div className="vlog-container">
                        <div className="vlog-play">▷</div>
                     </div>

                    <div className="vlog-info">
                        <p className="vlog-title">TITLUTITLUTITLUTITLU</p>
                        <p className="vlog-dots">⋮</p>
                    </div>
                    <p className="vlog-views">▶ 15</p>
                </div>

                <div className="vlog-card">
                    <div className="vlog-container">
                        <div className="vlog-play">▷</div>
                     </div>

                    <div className="vlog-info">
                        <p className="vlog-title">TITLUTITLUTITLUTITLU</p>
                        <p className="vlog-dots">⋮</p>
                    </div>
                    <p className="vlog-views">▶ 15</p>
                </div>

                <div className="vlog-card">
                    <div className="vlog-container">
                        <div className="vlog-play">▷</div>
                     </div>

                    <div className="vlog-info">
                        <p className="vlog-title">TITLUTITLUTITLUTITLU</p>
                        <p className="vlog-dots">⋮</p>
                    </div>
                    <p className="vlog-views">▶ 15</p>
                </div>

                <div className="vlog-card">
                    <div className="vlog-container">
                        <div className="vlog-play">▷</div>
                     </div>

                    <div className="vlog-info">
                        <p className="vlog-title">TITLUTITLUTITLUTITLU</p>
                        <p className="vlog-dots">⋮</p>
                    </div>
                    <p className="vlog-views">▶ 15</p>
                </div>

                <div className="vlog-card">
                    <div className="vlog-container">
                        <div className="vlog-play">▷</div>
                     </div>

                    <div className="vlog-info">
                        <p className="vlog-title">TITLUTITLUTITLUTITLU</p>
                        <p className="vlog-dots">⋮</p>
                    </div>
                    <p className="vlog-views">▶ 15</p>
                </div>

                <div className="vlog-card">
                    <div className="vlog-container">
                        <div className="vlog-play">▷</div>
                     </div>

                    <div className="vlog-info">
                        <p className="vlog-title">TITLUTITLUTITLUTITLU</p>
                        <p className="vlog-dots">⋮</p>
                    </div>
                    <p className="vlog-views">▶ 15</p>
                </div>

                <div className="vlog-card">
                    <div className="vlog-container">
                        <div className="vlog-play">▷</div>
                     </div>

                    <div className="vlog-info">
                        <p className="vlog-title">TITLUTITLUTITLUTITLU</p>
                        <p className="vlog-dots">⋮</p>
                    </div>
                    <p className="vlog-views">▶ 15</p>
                </div>

                <div className="vlog-card">
                    <div className="vlog-container">
                        <div className="vlog-play">▷</div>
                     </div>

                    <div className="vlog-info">
                        <p className="vlog-title">TITLUTITLUTITLUTITLU</p>
                        <p className="vlog-dots">⋮</p>
                    </div>
                    <p className="vlog-views">▶ 15</p>
                </div>

            </div>
                    

         </div>

    </div>
    )

}