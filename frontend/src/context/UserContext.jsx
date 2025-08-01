import React, { createContext, useEffect, useState } from 'react'
import axios from 'axios'
export const userDataContext = createContext();

const UserContext = ({children}) => {
  const serverUrl ="https://virtualassistance-backend-xu9e.onrender.com";
  const [userData,setUserData]= useState(null)
  const [frontendImage, setFrontendImage] = useState(null)
    const [backendImage, setBackendImage] = useState(null)
    const [selectedImage,setSelectedImage] = useState(null)
  const handleCurrentUser = async()=>{
    try {
      const result = await axios.get(`${serverUrl}/api/user/current`,{withCredentials:true})
      setUserData(result.data)
      console.log(result.data)
    } catch (error) {
      // console.log(error)
      
    }
  }

const getGeminiResponse = async (command) => {
  try {
    const result = await axios.post(`${serverUrl}/api/user/asktoassistant`, { command }, { withCredentials: true });
     console.log(result.data)
     return result.data
    
  } catch (error) {
    console.error("Gemini API Error:", error.response?.data || error.message);  
    return null;  // ✅ Always return something
  }
};
//  useEffect(() => {
//     if (!userData) return;

//     const testGemini = async () => {
//       const res = await getGeminiResponse('who created you');
//       if (res?.response) {
//         console.log("🤖 Gemini Test Success:", res.response);
//       } else {
//         console.warn("⚠️ Gemini Test Failed:", res);
//       }
//     };

//     testGemini();
//   }, [userData]);


  useEffect(()=>{
    handleCurrentUser()
  },[])
  const value = {
    serverUrl,userData,setUserData,frontendImage, setFrontendImage,backendImage, setBackendImage,selectedImage,setSelectedImage,getGeminiResponse

  }
  return (
    <div>
      <userDataContext.Provider value={value}>
   {children}
      </userDataContext.Provider>
    </div>
  )
}

export default UserContext
