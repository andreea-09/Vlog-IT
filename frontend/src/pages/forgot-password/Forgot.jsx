import "./Forgot.css"
import InputOMG from "./input/input.jsx"
import mailImage from "../../assets/mail.png"

import { useState } from "react"
import { useNavigate } from "react-router-dom"

export default function ForgotPassword() {

    const [remembermail, setRememberMail] = useState();
    const navigate = useNavigate();

    // const server = 'http://localhost:6969/user-post'
    // async function handlesignUp(mail){
    //     const requestBody = {
    //             mail: mail,
    //     }
    //     console.log(requestBody);
    //     const croiImiDaTigari = await fetch(server, {
    //         method: 'POST',
    //         headers:{ 'content-Type': 'application/json' },
    //         body: JSON.stringify(requestBody),
    //     })

    //     navigate("/login-page");

    //     console.log(croiImiDaTigari);
    // }
    return(
    <div className="forgot-pass-container">
        <div className="title-wrapper">
            <p>Forgot password</p>
        </div>
        <div className="inputs-wrapper">
            <InputOMG text={'Mail'} image={mailImage} setThing={setRememberMail}/>
        </div>
        <div className="button-wrapper">
                <button
                    onClick={()=>{
                        // handlesignUp(remembermail);
                        console.log(remembermail)
                        
                }}>
                    
                    Send
                </button>
        </div>

     </div>
    )

}