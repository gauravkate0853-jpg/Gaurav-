import React, { useContext, useState } from 'react'
import bg from '../assets/authBg.png'
import { IoEyeOff, IoEye } from "react-icons/io5";
import { useNavigate } from 'react-router-dom'
import axios from 'axios';
import { userDataContext } from '../context/UserContext';


const SignUp = () => {
    const [showPassword, setShowPassword] = useState(false);
    const {serverUrl}= useContext(userDataContext);
    const navigate = useNavigate();
    const[name,setName] = useState('');
    const[email,setEmail] = useState('');
        const[loading, setLoading] = useState(false);
    
    const[password,setPassword] = useState('');
    const[err,setErr] = useState('');
    const handleSignUp = async(e) => {
        e.preventDefault();
        setErr('');
        setLoading(true);
        try {
            let result = await axios.post(`${serverUrl}/api/auth/signup`, {
            name,
            email,
            password
        },{withCredentials: true});
        setUserData(result.data)
            setLoading(false)
            navigate("/customize")
        
            
        } catch (error) {
            setErr(error.response.data.message);
            setUserData(null)
                setLoading(false)
            
        }

    }
    
    return (
        <div className='w-full h-[100vh] bg-cover flex justify-center items-center' style={{ backgroundImage: `url(${bg})` }}>
            <form className='w-[90%] h-[600px] max-w-[500px] bg-[black]/30 backdrop-blur shadow-lg shadow-black flex flex-col items-center justify-center gap-[20px] px-[20px]' onSubmit={handleSignUp}>
                <h1 className='text-white text-[30px] font-semibold mb-[30px]'>Register to <span className='text-blue-400 '>Virtual Assistant</span></h1>
                <input type="text" placeholder='Enter your Name' className=' w-full h-[60px] outline-none border-2 border-white bg-transparent text-white placeholder-gray-300 px-[20px] py-[10px] rounded-full text-[18px]' required onChange={(e)=>setName(e.target.value)} value={name} />
                <input type="email" placeholder='Email ' className=' w-full h-[60px] outline-none border-2 border-white bg-transparent text-white placeholder-gray-300 px-[20px] py-[10px] rounded-full text-[18px]'required onChange={(e)=>setEmail(e.target.value)} value={email}  />

                <div className='w-full h-[60px] border-2 border-white bg-transparent text-white  rounded-full text-[18px] relative'>
                    <input type={showPassword?"text":"password"} placeholder='password' className=' w-full h-full outline-none  bg-transparent text-white placeholder-gray-300 px-[20px] py-[10px] rounded-full text-[18px]'required onChange={(e)=>setPassword(e.target.value)} value={password} />
                    {!showPassword && <IoEye className='absolute top-[20px] right-[20px] textwhite h-[25px] w-[25px]'onClick={()=>setShowPassword(true)} />}
                    {showPassword && <IoEyeOff className='absolute top-[20px] right-[20px] textwhite h-[25px] w-[25px]'onClick={()=>setShowPassword(false)} />}

                    
                </div>
                
                    {err.length > 0 && <span className='text-red-500 text-[16px]'>{err}</span>}
                
                <button className='min-w-[150px] h-[60px] bg-white rounded-full text-[19px] mt-[30px]'disabled={loading}>{loading?"Loading..":" Sign Up"}</button>
                <p className='text-white text-[16px]'>Already have an account? <span className='text-blue-400 cursor-pointer' onClick={()=>navigate('/signin')}>Sign In</span></p>



            </form>


        </div>
    )
}


export default SignUp
