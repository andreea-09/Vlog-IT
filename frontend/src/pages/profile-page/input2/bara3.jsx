import "./bara3.css"
import vlogImage from "../../../assets/vlog.png"
import itImage from "../../../assets/it.png"


import { useState } from "react"
import { Link } from "react-router-dom"

export default function BaraSusProfile() {


    return (
        <div className="header_container">

            <div className="logo">
                <img className="logo-img" src={vlogImage} />
                <img className="logo-img" src={itImage} />
            </div>

            <div className="chestii">
                <a href="#">Search</a>
                <Link to="/profile-page" className="profil">Profil</Link>
                <Link to="/sign-up" >Register</Link>
            </div>

        </div>
    )

}