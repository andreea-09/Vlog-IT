import "./SignUp.css"
import InputOMG from "./input/input.jsx"
import nameImage from "../../assets/fullnameIcon.png"
import phoneImage from "../../assets/phone.png"
import mailImage from "../../assets/mail.png"
import lockImage from "../../assets/lock.png"

import { useState } from "react"
import { useNavigate } from "react-router-dom"

export default function SignUpPage() {

    const [remembername, setRememberName] = useState();
    const [rememberphone, setRememberPhone] = useState();
    const [remembermail, setRememberMail] = useState();
    const [rememberpassword, setRememberPassword] = useState();
    const [rememberconfirmpass, setRememberConfirmPass] = useState();
    const navigate = useNavigate();

    const server = 'http://localhost:6969/user-post'
    async function handlesignUp(nume, telefon, mail, parola, confirmPass){
        const requestBody = {
                name: nume,
                telefon: telefon,
                mail: mail,
                parola: parola,
                confPass: confirmPass
        }
        console.log(requestBody);
        const croiImiDaTigari = await fetch(server, {
            method: 'POST',
            headers:{ 'content-Type': 'application/json' },
            body: JSON.stringify(requestBody),
        })

        if(rememberpassword !== rememberconfirmpass){
            alert("Parolele nu conincid!");
            return;
        }

        navigate("/login-page");

        console.log(croiImiDaTigari);
    }
    return(
    <div className="signup-container">
        <div className="title-wrapper">
            <p>Pregătit să devii influencer IT?</p>
        </div>
        <div className="inputs-wrapper">
            <InputOMG text={'Full Name'} image={nameImage} setThing={setRememberName}/>
            <InputOMG text={'Phone Number'} image={phoneImage} setThing={setRememberPhone} />
            <InputOMG text={'Mail'} image={mailImage} setThing={setRememberMail}/>
            <InputOMG text={'Password'} image={lockImage} setThing={setRememberPassword}/>
            <InputOMG text={'Confirm Password'} image={lockImage} setThing={setRememberConfirmPass}/>
        </div>
        <div className="signup-button-wrapper">
                <signup-button
                    onClick={()=>{
                        handlesignUp(remembername, rememberphone, remembermail, rememberpassword, rememberconfirmpass);
                        console.log(remembername, ">>", rememberphone, ">>", remembermail, ">>", rememberpassword, ">>", rememberconfirmpass)
                        
                }}>
                    
                    Sign Up
                </signup-button>
        </div>

     </div>
    )

}