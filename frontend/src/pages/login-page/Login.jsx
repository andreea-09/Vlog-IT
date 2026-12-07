import "./Login.css"
import InputOMG from "./input/input.jsx"
import mailImage from "../../assets/mail.png"
import lockImage from "../../assets/lock.png"

import { useState } from "react"
import { Link } from "react-router-dom"
import { Routes, Route, Navigate } from "react-router-dom"
import { useNavigate } from "react-router-dom"
// import { Link, useNavigate } from "react-router-dom"

export default function LoginPage() {

    const [remembermail, setRememberMail] = useState();
    const [rememberpassword, setRememberPassword] = useState();

    const navigate = useNavigate();

    const server = 'http://localhost:6969/user-post'
    async function handlesignUp(mail, parola){
        const requestBody = {
                mail: mail,
                parola: parola,
        }
        console.log(requestBody);
        const croiImiDaTigari = await fetch(server, {
            method: 'POST',
            headers:{ 'content-Type': 'application/json' },
            body: JSON.stringify(requestBody),
        })

        navigate("/profile-page");

        console.log(croiImiDaTigari);
    }
    return(
    <div className="login-container">
        <div className="title-wrapper">
            <p>Bine ai revenit,<br />
            influencer IT!
            </p>
        </div>
        <div className="inputs-wrapper">
            <InputOMG text={'Mail'} image={mailImage} setThing={setRememberMail}/>
            <InputOMG text={'Password'} image={lockImage} setThing={setRememberPassword}/>
        </div>
        <div className="login-button-wrapper">
                <login-button
                    onClick={()=>{
                        handlesignUp(remembermail, rememberpassword);
                        console.log(remembermail, ">>", rememberpassword);
                        
                }}>
                    
                    Log in
                </login-button>
        </div>

            <div className="trimitere-link">
                    <Link to="/forgot-password" className="forgot-pass-link">Forgot password?</Link>
                    <p> No account? Press here to <Link to="/sign-up" className="sign-up-link">sign Up</Link></p>
                </div>

     </div>
    )

}