import React, { useContext } from 'react'
import { userDataContext } from '../context/UserContext'

const Card = ({image}) => {
  const {serverUrl,userData,setUserData,frontendImage, setFrontendImage,backendImage, setBackendImage,selectedImage,setSelectedImage}=useContext(userDataContext)
  return (
    <div className={` w-[80px] h-[160px] lg:w-[150px] lg:h-[250px] bg-[#03031c] border-2 border-blue rounded-2xl overflow-hidden hover:shadow-2xl hover:shadow-blue-950 cursor-pointer hover:border-4 hover:border-white ${selectedImage==image?"border-white shadow-2xl shadow-blue-95":null}`} onClick={()=>
    {setSelectedImage(image)
      setBackendImage(null)
      setFrontendImage(null)
    }}>
        <img src={image} className='w-full h-full object-cover'  />
      
    </div>
  )
}

export default Card
