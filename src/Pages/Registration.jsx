import Lottie from "lottie-react"; 
import regAni from "../../public/animation/Animation - 1702116327416.json" 
import { useRef, useState } from "react";
import { toast } from "react-toastify"; 
import { AiFillEye } from 'react-icons/ai';
import { PiEyeClosedBold } from "react-icons/pi";
import { Link, useNavigate } from "react-router-dom";
import { getAuth, createUserWithEmailAndPassword, updateProfile } from "firebase/auth";
import { getDatabase, ref, set } from "firebase/database";

const Registration = () => {
    const auth = getAuth();
    const navigate = useNavigate();
    const db = getDatabase();
  // REGEX
  const emailRegex =/^[^\s@]+@[^\s@]+\.[^\s@]+$/

  const phoneRegex =   /^(?:\+88|88)?01[3-9]\d{8}$/

  const passwordRegex = /^[A-Za-z0-9]{6,}$/

   // input field
   const [firstName,setFirstName] = useState(""); 
   const [email,setEmail] = useState("");
   const [phone,setPhone] = useState("");
   const [password,setPassword] = useState("");
   const [Repassword,setRePassword] = useState("");

   // massage error
   const [firstNameError,setFirstNameError] = useState(""); 
   const [emailError,setEmailError] = useState("");
   const [phoneError,setPhoneError] = useState("");
   const [passwordError,setPasswordError] = useState("");
   const [RepasswordError,setRePasswordError] = useState(""); 

    //show password 
    const [showPassword,setShowPassword] = useState("password")
    const [reshowPassword,setReShowPassword] = useState("password")

    const firstRef = useRef(); 
    const emailRef = useRef();
    const phoneRef = useRef();
    const passwordRef = useRef(); 
    const repasswordRef = useRef(); 

    const handleShowPassword= ()=>{
      if(showPassword == "password"){
          setShowPassword("text")
      }
      else{
          setShowPassword("password")
      }
  }
  
  
      const handleReShowPassword= ()=>{
      if(reshowPassword == "password"){
          setReShowPassword("text")
      }
      else{
          setReShowPassword("password")
      }
  }
  const handleFirstName = (event)=>{
          setFirstName(event.target.value);
          setFirstNameError("")
          console.log(firstName)
      } 
      const handleEmail = (event)=>{
          setEmail(event.target.value);
          setEmailError("")
      }
      const handlePhone = (event)=>{
          setPhone(event.target.value);
          setPhoneError("")
      }
      const handlePassword = (event)=>{
          setPassword(event.target.value);
          setPasswordError("")  
      }
      const handleRePassword = (event)=>{
          setRePassword(event.target.value);
          setRePasswordError("")
      }
  
      const handleRegister = (event)=>{
          event.preventDefault();
          if(firstName ==""){
              firstRef.current.focus()
              setFirstNameError(" Enter Your First Name!")
          } 
          else if(email ==""){
              emailRef.current.focus()
              setEmailError(" Enter Your Email Address!")
          }
          else if(!emailRegex.test(email)){
              setEmailError("wrong")
          }
          else if(phoneError ==""){
              phoneRef.current.focus()
              setPhoneError(" Enter Your Phone Number!")
          }
          else if(!phoneRegex.test(phone)){
              setPhoneError("Wrong Number")
          }
          else if(password ==""){
              passwordRef.current.focus()
              setPasswordError(" Enter Your Password!")
          }
          else if(!passwordRegex.test(password)){
              setPasswordError("input strong password")
          }
          else if(Repassword ==""){
              repasswordRef.current.focus()
              setRePasswordError("Re-Enter Your Password!")
          }  
          else if(password != Repassword){
              setRePasswordError("not match!")
          }
          else{
                setFirstName("") 
                setEmail("")
              setPhone("")
              setPassword("")
              setRePassword("")

            createUserWithEmailAndPassword(auth, email, password)
            .then((userCredential) => {
                updateProfile(auth.currentUser, {
                    displayName: firstName ,
                    photoURL: "https://png.pngtree.com/png-vector/20210604/ourmid/pngtree-gray-avatar-placeholder-png-image_3416697.jpg"
                }) 
                .then(()=>{
                    const user = userCredential.user;
                    toast.success("Registration succesfull")
                    navigate('/')  
                    console.log(user)
                    set(ref(db, 'users/' + auth.currentUser.uid), {
                        username: auth.currentUser.displayName,
                        email: auth.currentUser.email, 
                      });

                })
            })
            .catch((error) => {
                const errorCode = error.code;
                const errorMessage = error.message;
                console.log(errorCode,errorMessage) 
            if(errorMessage.includes("auth/email-already-in-use")){
                alert("Email already in use")
            }
            if(errorMessage.includes("auth/weak-password")){
                alert("Password should be at least 6 characters")
            }
            // ..
            });
          }
        }
    return (
  <form action=""  onSubmit={handleRegister}>
         <div id="registration" >   
      <div className="main ">
                <div className="left">
                    <img  src="../../images/TextTwist.png" alt="" />
              <div className="reg-text">
              <h1>Get started with easily register</h1>
                <p>Free register and you can enjoy it</p>
              </div>  
          <div className="reg-input">
                <input value={firstName} onChange={handleFirstName} id='name' className='form-input' type="text" placeholder='Enter Your Name' ref={firstRef}/>
                <label htmlFor="name" className="label-input">Name</label>
                <p className='error'>{firstNameError}</p>
              </div> 
              <div className="reg-input">
                <input value={email} onChange={handleEmail} type="email" id='email' className='form-input' placeholder="Enter Your Email" ref={emailRef}/>
                <label htmlFor="email" className="label-input">Email Address</label>
                <p className='error'>{emailError}</p>
              </div>  
              <div className="reg-input">
                <input value={phone} onChange={handlePhone} type="phone" id='phone' className='form-input' placeholder="Enter Your Number" ref={phoneRef}/>
                <label htmlFor="phone" className="label-input">Phone Number</label>
                <p className='error'>{phoneError}</p>
              </div>
           <div className="reg-input">
                <input value={password} onChange={handlePassword} type={showPassword} id='password' className='form-input' placeholder="Enter Your Password" ref={passwordRef}/>
                <label htmlFor="password" className="label-input">Password</label>
                <p className='error'>{passwordError}</p>
                {
                showPassword== "password"?
                <PiEyeClosedBold onClick={handleShowPassword} className='absolute top-7 right-2 text-cyan-800 text-[25px] cursor-pointer'></PiEyeClosedBold> :
                <AiFillEye onClick={handleShowPassword} className='absolute top-7 right-2 text-cyan-800 text-[25px] cursor-pointer'></AiFillEye> 
                }
              </div>
              <div className="reg-input">
                <input value={Repassword} onChange={handleRePassword} type={reshowPassword} id='confirm' className='form-input'placeholder="Re-Enter Your Password" ref={repasswordRef}/>
                <label htmlFor="confirm" className="label-input">Confirm Password</label>
                <p className='error'>{RepasswordError}</p>
                {
                    reshowPassword== "password"?
                    <PiEyeClosedBold onClick={handleReShowPassword} className='absolute top-7 right-2 text-cyan-800 text-[25px] cursor-pointer'></PiEyeClosedBold> :
                    <AiFillEye onClick={handleReShowPassword} className='absolute top-7 right-2 text-cyan-800 text-[25px] cursor-pointer'></AiFillEye> 
                }
              </div> 
              <div className="reg-input">
              <button type="submit">Sign Up</button>
              </div>
              <p>Have Already account? <Link to='/' className="text-blue-700 font-medium">Please Login</Link></p>
                </div>
                <div className="right ">
                   <Lottie className="lottie" animationData={regAni}></Lottie> 
                </div>
             </div>
      </div>
  </form>  
    );
};

export default Registration;