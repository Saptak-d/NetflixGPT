import  { useRef, useState } from 'react'
import Header from './Header'
import { checkValidData } from '../utils/validate';
import {auth} from "../utils/firebase.js"
import { createUserWithEmailAndPassword, signInWithEmailAndPassword, updateProfile } from 'firebase/auth';
import { useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { addUser } from '../utils/userSlice.js';


const Login = () => {
  const[isSignInForm ,setIsSignInForm] = useState(true);
  const [errorMsg,setErrorMsg] = useState(null);
  const navigate = useNavigate()
  const    name  = useRef(null);
  const    email = useRef(null);
  const password = useRef(null);
  const dispatch = useDispatch()

const handleBtnClick = ()=>{
  //validate the form data
  const validateMessage =  checkValidData(email.current?.value,password.current.value)
  console.log("validation result  ---------",validateMessage);
   setErrorMsg(validateMessage)

   if(validateMessage ) return ;
   if(!isSignInForm){
    //sing up
    createUserWithEmailAndPassword(
          //sing up
      auth,email.current?.value,
      password.current.value
    )
  .then((userCredential) => {
    const user = userCredential.user;
    console.log("auth value -------",auth)
    // Call this fn to update the 
    updateProfile(user, {
  displayName: name?.current?.value,
   photoURL: "https://avatars.githubusercontent.com/u/161841612?v=4"
   }).then(() => {
  // Profile updated!
   const {uid , email,displayName ,photoURL} = auth.currentUser;
      dispatch(addUser({
        uid: uid ,
        email : email , 
        displayName : displayName ,
        photoURL : photoURL 
      }
      //update the store
    )
  )
   navigate("/Browse")
        
  
}).catch((error) => {
  // An error occurred
 setErrorMsg(error.message)
});

    // ...
  })
  .catch((error) => {
    const errorCode = error.code;
    const errorMessage = error.message;

    setErrorMsg(errorMessage)
    // ..
  });
   }
   else{
    // sign In
    const validateMessage = checkValidData(email?.current?.value , password.current.value);
     setErrorMsg(validateMessage)
     if(validateMessage ) return ;
      signInWithEmailAndPassword(auth,email?.current?.value , password.current.value)
  .then((userCredential) => {
    // Signed in 
    const user = userCredential.user;
    navigate("/Browse")
    // ...
  })
  .catch((error) => {
    const errorCode = error.code;
    const errorMessage = error.message;
    setErrorMsg(errorMessage);
  });
    
   }

}

  const toggleSignInForm = ()=>{
    setIsSignInForm(!isSignInForm)
  }
  return (
      <>
      <Header/>
    <div className='absolute'>
          <img 
         src="https://assets.nflxext.com/ffe/siteui/vlv3/26b49bdf-9cd6-4414-aef6-c4e30cab8f78/web/IN-en-20261123-TRIFECTA-perspective_4df8ce38-dc38-4370-8067-7bb176a2cea8_large.jpg" alt="Logo" />

    </div>
    <form onSubmit={(e)=> e.preventDefault()} className=' w-3/12 absolute p-12 bg-black/78  my-36 mx-auto right-0 left-0 text-white rounded-lg '>
        <h1 className='font-bold text-3xl py-4'> { isSignInForm ? "Sign In" : "Sign Up" }</h1>
        {!isSignInForm &&  <input ref={name} type="text" placeholder='Name' className='p-2 my-4 bg-gray-600 w-full'/>}
         <input ref={email}  type="text" placeholder='Email Address' className='p-2 my-4 bg-gray-600 w-full'/>
        <input ref={password} type="password" placeholder='Password' className='p-2 my-4 bg-gray-600  w-full'/>

         <p className='text-red-500 font-bold text-lg py-2'> {errorMsg && errorMsg}</p>

         <button className='p-3 my-6 bg-red-500  w-full rounded-lg' onClick={handleBtnClick}>{ isSignInForm ? "Sign In" : "Sign Up" }</button>
         <p className='cursor-pointer' onClick={toggleSignInForm}>{ isSignInForm ? "New to Netflix? Sign Up Now " : "Already have an Account Sign In" }</p>
    </form>
    </>
  )
}

export default Login