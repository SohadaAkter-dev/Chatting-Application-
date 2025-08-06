import Lottie from "lottie-react"; 
import regAni from "../../public/animation/Animation - 1702120060373.json" 
import {useRef, useState } from "react";
import { toast } from "react-toastify"; 
import { AiFillEye } from 'react-icons/ai';
import { PiEyeClosedBold } from "react-icons/pi";
import { Link, useNavigate } from "react-router-dom";
import { getAuth, signInWithEmailAndPassword} from "firebase/auth";
import { useDispatch} from "react-redux";
import { userLoginInfo } from "../Slice/userSlice";
import { FcGoogle } from "react-icons/fc"; 

const Login = () => {  
    const auth = getAuth();
    const navigate= useNavigate();
    const dispatch = useDispatch();
   
    // REGEX
  const emailRegex =/^[^\s@]+@[^\s@]+\.[^\s@]+$/
  

   // input field 
   const [email,setEmail] = useState(""); 
   const [password,setPassword] = useState(""); 

   // massage error 
   const [emailError,setEmailError] = useState(""); 
   const [passwordError,setPasswordError] = useState(""); 

    //show password 
    const [showPassword,setShowPassword] = useState("password") 
 
    const emailRef = useRef(); 
    const passwordRef = useRef();  
    const handleShowPassword= ()=>{
        if(showPassword == "password"){
            setShowPassword("text")
        }
        else{
            setShowPassword("password")
        }
    }  

        const handleEmail = (event)=>{
            setEmail(event.target.value);
            setEmailError("")
        } 
        const handlePassword = (event)=>{
            setPassword(event.target.value);
            setPasswordError("")  
        } 
    
        const handleRegister = (event)=>{
            event.preventDefault();  
            if(email ==""){
                emailRef.current.focus()
                setEmailError(" Enter Your Email Address!")
            }
            else if(!emailRegex.test(email)){
                setEmailError("wrong")
            }  
            else if(password ==""){
                passwordRef.current.focus()
                setPasswordError(" Enter Your Password!")
            }   
            else{
                setEmail("") 
                setPassword("") 
                signInWithEmailAndPassword(auth, email, password)
                .then((userCredential) => { 
                    // Signed in 
                    const user = userCredential.user; 
                    toast.success("Login succesfull") 
                    dispatch(userLoginInfo(user));
                    localStorage.setItem("user",JSON.stringify(user));
                    navigate('/profile');
                    // ...
                })
                .catch((error) => {
                    const errorCode = error.code;
                    const errorMessage = error.message;
                    console.log(errorCode,errorMessage)
                    if(errorMessage.includes("auth/invalid-credential")){
                        alert("wrong email & password")
                    }
                });
            }
          }
    //  const handleGoogleAuth=()=>{
    //     signInWithPopup(auth,provider).then((result)=>{
    //         const google=result.google;
    //         setGoogle(google); 
    //     }).catch((err)=>{
    //         console.log(err);
    //     })
    //  }  
    //  useEffect(()=>{
    //     if (google != null){
    //         navigate('/profile')
    //     }
    //  },[google]);
    return (
        <div>
            <form action=""  onSubmit={handleRegister}>
         <div id="registration" >   
      <div className="main ">
                <div className="left">
                    <img  src="../../images/TextTwist.png" alt="" />
              <div className="reg-text">
              <h1>Get started with easily Login</h1>
                <p>Login and enjoy</p>
              </div>
              <div className="reg-inputs">
          <div className=" input-one "> 
              <div className="reg-input">
                <input value={email} onChange={handleEmail} type="text" id='email' className='form-input' placeholder="Enter Your Email" ref={emailRef}/>
                <label htmlFor="email" className="label-input">Email Address</label>
                <p className='error'>{emailError}</p>
              </div>
          </div>
           <div className="input-two  "> 
           <div className="reg-input">
                <input value={password} onChange={handlePassword} type={showPassword} id='password' className='form-input' placeholder="Enter Your Password" ref={passwordRef}/>
                <label htmlFor="password" className="label-input">Password</label>
                <p className='error'>{passwordError}</p>
                {
                showPassword== "password"?
                <PiEyeClosedBold onClick={handleShowPassword} className='absolute top-7 right-2 text-cyan-800 text-[25px] cursor-pointer'></PiEyeClosedBold> :
                <AiFillEye onClick={handleShowPassword} className='absolute top-4 right-1 text-cyan-800 text-[25px] cursor-pointer'></AiFillEye> 
                }
              </div> 
           </div>
              </div>
              <div className="reg-input">
              <button type="submit">Login</button>
              </div>
             
              <p>Don't have an account? <Link to='/registration' className="text-blue-700 font-medium">Please Registration</Link></p>
                </div>
                <div className="right ">
                   <Lottie className="lottie" animationData={regAni}></Lottie> 
                </div>
             </div>
      </div>
  </form>  
        </div>
    );
};

export default Login;