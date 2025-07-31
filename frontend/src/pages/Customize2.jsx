import React, { useContext, useState } from 'react';
import { userDataContext } from '../context/UserContext';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { IoArrowBackSharp } from "react-icons/io5";

const Customize2 = () => {
  const navigate = useNavigate();
  const { userData, backendImage, selectedImage, frontendImage, serverUrl, setUserData } = useContext(userDataContext);
  const [Assistantname, setAssistantName] = useState(userData?.Assistantname || "");
  const [loading,setLoading]= useState(false)

  const handleUpdateAssistant = async () => {
    setLoading(true)
    try {
      let formData = new FormData();
      formData.append("assistantName", Assistantname);

      if (backendImage) {
        formData.append("assistantImage", backendImage);
      } else if (selectedImage) {
        formData.append("imageUrl", selectedImage);
      }

      const result = await axios.post(`${serverUrl}/api/user/update`, formData, { withCredentials: true });
      setLoading(false)
      console.log(result.data);
      setUserData(result.data);
      navigate('/')
    } catch (error) {
      setLoading(false)
      console.log(error);
    
    }
  };

  return (
    
    <div className='w-full h-[110vh] bg-gradient-to-b from-[black] to-[#0303cf] flex justify-center items-center flex-col p-[20px] gap-[20px] relative'>
      <IoArrowBackSharp className='absolute top-[30px] left-[30px] text-white w-[25px] h-[25px] cursor-pointer ' onClick={()=>navigate('/customize')} />
      <h1 className='text-white text-[30px] text-center'>
        Enter your <span className='text-blue-200'>Assistant Name</span>
      </h1>

      {(backendImage || selectedImage) && (
        <img
          src={backendImage ? frontendImage : selectedImage}
          alt="Selected Assistant"
          className="w-[150px] h-[150px] object-cover rounded-full border-2 border-white"
        />
      )}

      <input
        type="text"
        placeholder='Enter your Assistant Name'
        className='w-[350px] h-[60px] outline-none border-2 border-white bg-transparent text-white placeholder-gray-300 px-[20px] py-[10px] rounded-full text-[18px]'
        required
        onChange={(e) => setAssistantName(e.target.value)}
        value={Assistantname}
      />

      {Assistantname && (
        <button
          className='min-w-[280px] h-[60px] bg-white rounded-full text-[19px] mt-[30px] cursor-pointer' disabled={loading}
          onClick={() => {
            handleUpdateAssistant();
            navigate('/customize2');
          }}
        >
          {!loading ? "Finally create your Assistant":"Loading"}
        </button>
      )}
    </div>
  );
};

export default Customize2;
