import "./bara.css"
import vlogImage from "../../../assets/vlog.png"
import itImage from "../../../assets/it.png"


import { useState } from "react"
import { Link } from "react-router-dom"

export default function BaraSus() {


    return (
        <div className="header_container">

            <div className="logo">
                <img className="logo-img" src={vlogImage} />
                <img className="logo-img" src={itImage} />
            </div>

            <div className="chestii">
                <a href="#">Search</a>
                <Link to="/login-page" >Login</Link>
                <Link to="/sign-up" className="register">Register</Link>
            </div>

        </div>
    )

}