import React, { useContext, useRef, useState } from 'react'
import Card from '../components/Card'
import image1 from '../assets/1.gif'
import image2 from '../assets/image2.jpg'
import image3 from '../assets/authBg.png'
import image4 from '../assets/image4.png'
import image5 from '../assets/image5.png'
import image6 from '../assets/image6.jpeg'
import image7 from '../assets/image7.jpeg'
import { LuImagePlus } from "react-icons/lu";
import { userDataContext } from '../context/UserContext'
import { useNavigate } from 'react-router-dom'
import { IoArrowBackSharp } from "react-icons/io5";







const Customize = () => {
  const {serverUrl,userData,setUserData,frontendImage, setFrontendImage,backendImage, setBackendImage,selectedImage,setSelectedImage}=useContext(userDataContext)
  const inputImage = useRef()
  const handleImage =(e)=>{
    const file = e.target.files[0]
    setBackendImage(file)
    setFrontendImage(URL.createObjectURL(file))
  }
  const navigate = useNavigate()

  return (
    <div className=' w-full h-[110vh] bg-gradient-to-b from-[black] to-[#0303cf] flex justify-center items-center flex-col p-[20px] gap-[20px]'>
                 <IoArrowBackSharp className='absolute top-[30px] left-[30px] text-white w-[25px] h-[25px] cursor-pointer ' onClick={()=>navigate('/')} />
           
      
      <h1 className='text-white text-[30px] text-center'>Select your <span className='text-blue-200'>Assistant Image</span></h1>
      <div className=' w-full max-w-[900px]  flex justify-center items-center flex-wrap gap-[15px] '>
        <Card image={image1} />
        <Card image={image2} />
        <Card image={image3} />
        <Card image={image4} />
        <Card image={image5} />
        <Card image={image6} />
        <Card image={image7} />
        <div className={`w-[80px] h-[160px] lg:w-[150px] lg:h-[250px] bg-[#03031c] border-2 border-blue rounded-2xl overflow-hidden hover:shadow-2xl hover:shadow-blue-950 cursor-pointer hover:border-4 hover:border-white flex justify-center items-center ${selectedImage=="input"?"border-white shadow-2xl shadow-blue-95":null} `}onClick={()=>{
          
          inputImage.current.click()
          setSelectedImage("input")}}>
          {!frontendImage && <LuImagePlus className='text-white w-[30px] h-[30px] ' />}
          {frontendImage && <img src={frontendImage} className='h-full object-cover'/>}
          



        </div>
        <input type="file" accept='image/*' ref={inputImage} hidden onChange={handleImage} />



      </div>
      {selectedImage && <button className='min-w-[150px] h-[60px] bg-white rounded-full text-[19px] mt-[30px] cursor-pointer' onClick={()=>navigate('/customize2')}>Next</button>}
      

    </div>
  )
}

export default Customize
