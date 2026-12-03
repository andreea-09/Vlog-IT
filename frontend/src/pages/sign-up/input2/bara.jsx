import "./bara.css"
import vlogImage from "../../../assets/vlog.png"
import itImage from "../../../assets/it.png"


import { useState } from "react"

export default function BaraSus() {


    return (
        <div className="header_container">

            <div className="logo">
                <img className="logo-img" src={vlogImage} />
                <img className="logo-img" src={itImage} />
            </div>

            <div className="chestii">
                <a href="#">Search</a>
                <a href="#">Login</a>
                <a href="#" className="register">Register</a>
            </div>

        </div>
    )

}