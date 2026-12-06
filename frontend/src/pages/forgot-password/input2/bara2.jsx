import "./bara2.css"
import vlogImage from "../../../assets/vlog.png"
import itImage from "../../../assets/it.png"


import { useState } from "react"
import { Link } from "react-router-dom"

export default function BaraSusForgot() {


    return (
        <div className="header_container">

            <div className="logo">
                <img className="logo-img" src={vlogImage} />
                <img className="logo-img" src={itImage} />
            </div>

            <div className="chestii">
                <a href="#">Most liked</a>
                <Link to="/login-page" className="login">Login</Link>
                <Link to="/sign-up">Register</Link>
            </div>

        </div>
    )

}