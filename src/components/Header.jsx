import { onAuthStateChanged, signOut } from 'firebase/auth';

import { auth } from '../utils/firebase';
import { useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { useEffect } from 'react';
import { addUser, removeUser } from '../utils/userSlice';

const Header = () => {

  const navigate  = useNavigate();
  const user = useSelector(store=>store.user)
  const dispatch = useDispatch()

  useEffect(()=>{

    onAuthStateChanged(auth, (user) => {
  if (user) {
    const {uid , email,displayName ,photoURL} = user;
    dispatch(addUser({
      uid: uid ,
      email : email , 
      displayName : displayName ,
      photoURL : photoURL }));
      navigate("/Browse")

  
  } else {
    // User is signed out
     dispatch(removeUser())
       navigate("/")
     
  }
});

},[]);

const handleSignout = ()=>{
  signOut(auth).then(() => {

}).catch((error) => {
  // An error happened.
});

}

  return (
    <div className=' absolute w-screen px-8 py-2 bg-gradient-to-b from-black z-10 flex justify-between '>
        <img className='w-44'
         src="https://occ.a.nflxso.net/dnmt/api/v6/iL4oJVDYZ8KLSrJ6eG2OwtghbfQ/AAAAAfvXMV3j5jJJXHjWo2Gzv6WgejyykrPhC9EcFZUmNc8K7TEnKH0bpu6QcY6xacpJ3nIGLg_23K6IhF5es11UpRhFBqmonagG17QKc71Yo5VREDM2ZMZ4AHKOnEIPj8i5NEON31iYaZQ.svg" alt="Logo" />

      { user &&  (<div className='flex'>
          <button onClick={handleSignout} className='p-2 m-2 bg-red-500 text-white rounded-2xl font-bold'>Sign Out</button>
          <div className='flex flex-col '>
          <img className='w-12 h-12' src={user?.photoURL } alt="" />
           <p className='text-black'> {user?.displayName}</p>
           </div>
        </div>)
        }



    </div>
  )
}

export default Header