import "./SignUp.css"
import InputOMG from "./input/input.jsx"
import nameImage from "../../assets/fullnameIcon.png"
import phoneImage from "../../assets/phone.png"
import mailImage from "../../assets/mail.png"
import lockImage from "../../assets/lock.png"

import { useState } from "react"

export default function SignUpPage() {

    const [remembername, setRememberName] = useState();
    const [rememberphone, setRememberPhone] = useState();
    const [remembermail, setRememberMail] = useState();
    const [rememberpassword, setRememberPassword] = useState();
    const [rememberconfirmpass, setRememberConfirmPass] = useState();

    const server = 'http://localhost:6969/user-post'
    async function handlesignUp(nume, parola){
        const croiImiDaTigari = await fetch(server + '/user-post', {
            method: 'POST',
            body: {
                name: nume,
                parola: parola,
            }
        })
    }
    return(
    <div className="signup-container">
        <div className="title-wrapper">
            <p>Pregătit să devii influencer IT?</p>
        </div>
        <div className="inputs-wrapper">
            <InputOMG text={'Full Name'} image={nameImage} setThing={setRememberName}/>
            <InputOMG text={'Phone Number'} image={phoneImage} setThing={setRememberPhone}/>
            <InputOMG text={'Mail'} image={mailImage} setThing={setRememberMail}/>
            <InputOMG text={'Password'} image={lockImage} setThing={setRememberPassword}/>
            <InputOMG text={'Confirm Password'} image={lockImage} setThing={setRememberConfirmPass}/>
        </div>
        <div className="button-wrapper">
                <button
                    onClick={()=>{
                        handlesignUp(remembername, rememberpassword);
                        console.log(remembername, ">>", rememberphone, ">>", remembermail, ">>", rememberpassword, ">>", rememberconfirmpass)
                        
                }}>
                    
                    Sign Up
                </button>
        </div>

     </div>
    )

}