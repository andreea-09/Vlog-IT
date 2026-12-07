import "./Forgot.css"
import InputOMG from "./input/input.jsx"
import mailImage from "../../assets/mail.png"

import { useState } from "react"
import { useNavigate } from "react-router-dom"

export default function ForgotPassword() {

    const [remembermail, setRememberMail] = useState();
    const navigate = useNavigate();
    return(
    <div className="forgot-container">
        <div className="title-wrapper">
            <p>Forgot password</p>
        </div>
        <div className="inputs-wrapper">
            <InputOMG text={'Mail'} image={mailImage} setThing={setRememberMail}/>
        </div>
        <div className="button-wrapper">
                <forgot-button
                    onClick={()=>{
                        handlesignUp(remembermail);
                        console.log(remembermail)
                        
                }}>
                    
                    Send
                </forgot-button>
        </div>

     </div>
    )

}