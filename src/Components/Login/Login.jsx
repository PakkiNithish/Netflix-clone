import React, { useState } from 'react'
import './Login.css'
import logo from '../../assets/logo.png';
import { login, signup } from '../../firebase';
import netflix_spinner from '../../assets/netflix_spinner.gif'

const Login = () => {

    const [signState, setSignState] = useState("Sign In");
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [pass, setPass] = useState("");
    const [loading, setLoading] = useState(false);

    const user_auth = async (event) => {
        event.preventDefault();
        setLoading(true);
        if (signState === "Sign In") {
            await login(email, pass);
        } else {
            await signup(name, email, pass);
        }
    }

    return (
        loading ? <div className="login-spinner">
            <img src={netflix_spinner} alt="" />
        </div> :
            <div className='login'>
                <img src={logo} className='login-logo' alt="" />
                <div className="login-form">
                    <h1>{signState}</h1>
                    <form>
                        {signState === "Sign Up" ?
                            <input value={name} onChange={(e) => { setName(e.target.value) }} type="text" placeholder='Your Name' /> : <></>}
                        <input value={email} onChange={(e) => { setEmail(e.target.value) }} type="email" placeholder='Email Id' />
                        <input value={pass} onChange={(e) => { setPass(e.target.value) }} type="password" placeholder='Password' />
                        <button onClick={user_auth} type='submit'>{signState}</button>
                        <div className="form-help">
                            <div className="remember">
                                <input type="checkbox" />
                                <label htmlFor="">Remember me</label>
                            </div>
                            <p>Need Help?</p>
                        </div>
                    </form>
                    <div className="form-switch">
                        {
                            signState === "Sign In" ?
                                <p> New to Netflix ? <span onClick={() => setSignState("Sign Up")}>Sign up now</span></p> : <p> Already have account ? <span onClick={() => setSignState("Sign In")}>Sign In now</span></p>
                        }
                    </div>
                </div>
            </div>
    )
}

export default Login