import React, { useEffect, useContext, useState } from 'react';
import annyang from 'annyang';
import { userDataContext } from '../context/UserContext';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import aiGif from '../assets/ai.gif';
import loaderGif from '../assets/loder.gif';
import ai from '../assets/ai.gif';


const Home = () => {
  const navigate = useNavigate();
  const { userData, serverUrl, setUserData, getGeminiResponse } = useContext(userDataContext);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLogOut = async () => {
    try {
      await axios.get(`${serverUrl}/api/auth/logout`, { withCredentials: true });
      setUserData(null);
      navigate('/signin');
    } catch (error) {
      console.error('Logout Error:', error);
    }
  };

  const speakOutLoud = (text) => {
    if (!text) return;
    if (annyang) annyang.abort();

    const utterance = new SpeechSynthesisUtterance(text);
    const voices = window.speechSynthesis.getVoices();

    const selectedVoice =
      voices.find(v => v.lang === 'hi-IN' && v.name.includes('Google')) ||
      voices.find(v => v.lang === 'mr-IN' && v.name.includes('Google')) ||
      voices.find(v => v.lang === 'en-GB') ||
      voices[0];

    if (selectedVoice) utterance.voice = selectedVoice;

    utterance.rate = 1;
    utterance.pitch = 1;
    window.speechSynthesis.speak(utterance);

    utterance.onend = () => {
      if (annyang) annyang.start({ continuous: true });
    };
  };

  const handleBasicCommands = (phrase) => {
    const now = new Date();
    const lower = phrase.toLowerCase();

    if (lower.includes('time') || lower.includes('baje')) {
      speakOutLoud(`अभी समय है ${now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: true })}।`);
      return true;
    }
    if (lower.includes('date') || lower.includes('tarikh')) {
      speakOutLoud(`आज की तारीख है ${now.toLocaleDateString()}।`);
      return true;
    }
    if (lower.includes('day') || lower.includes('din')) {
      speakOutLoud(`आज है ${now.toLocaleDateString('hi-IN', { weekday: 'long' })}।`);
      return true;
    }
    if (lower.includes('month') || lower.includes('mahina')) {
      speakOutLoud(`यह महीना है ${now.toLocaleDateString('hi-IN', { month: 'long' })}।`);
      return true;
    }
    return false;
  };

  const handleActionByType = (data) => {
    if (!data?.type) return;
    switch (data.type) {
      case 'youtube_play':
      case 'youtube_search':
        window.open(`https://www.youtube.com/results?search_query=${encodeURIComponent(data.userinput || '')}`, '_blank');
        break;
      case 'instagram_open':
        window.open('https://www.instagram.com', '_blank');
        break;
      case 'facebook_open':
        window.open('https://www.facebook.com', '_blank');
        break;
      case 'google_search':
        window.open(`https://www.google.com/search?q=${encodeURIComponent(data.userinput || '')}`, '_blank');
        break;
      default:
        console.log('No action matched for:', data.type);
        break;
    }
  };

  useEffect(() => {
    if (!userData) return;
    if (!annyang) return console.warn('❗ Speech Recognition not supported!');

    const commands = {
      '*phrase': async (phrase) => {
        console.log('🎤 You said:', phrase);
        setIsSpeaking(true);
        if (handleBasicCommands(phrase)) {
          setIsSpeaking(false);
          return;
        }
        try {
          const data = await getGeminiResponse(phrase);
          if (data?.response) {
            speakOutLoud(data.response);
            handleActionByType(data);
          }
        } catch (err) {
          console.error('Gemini Error:', err);
        } finally {
          setIsSpeaking(false);
        }
      },
    };

    annyang.addCommands(commands);
    annyang.start({ continuous: true });

    annyang.addCallback('soundstart', () => {
      console.log('🎙️ Sound Detected');
      setIsSpeaking(true);
    });

    annyang.addCallback('result', () => {
      console.log('✅ Speech Recognized');
    });

    annyang.addCallback('error', () => {
      setIsSpeaking(false);
    });

    return () => {
      annyang.abort();
      annyang.removeCommands();
      annyang.removeCallback('soundstart');
      annyang.removeCallback('result');
      annyang.removeCallback('error');
    };
  }, [userData, getGeminiResponse]);

  return (
    <div className="min-h-screen bg-gradient-to-b from-black to-[#060627] flex flex-col items-center justify-center gap-5 relative p-4">
      {/* Dropdown Menu */}
      <div className="absolute top-4 right-4">
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="bg-white px-4 py-2 rounded-full shadow font-semibold hover:bg-gray-100"
        >
          ☰ Menu
        </button>
        {menuOpen && (
          <div className="mt-2 bg-white rounded-md shadow absolute right-0 w-48">
            <button onClick={handleLogOut} className="w-full text-left px-4 py-2 hover:bg-gray-100">Log Out</button>
            <button onClick={() => navigate('/customize')} className="w-full text-left px-4 py-2 hover:bg-gray-100">Customize Assistant</button>
            <button
              onClick={() => speakOutLoud(`नमस्कार! मी ${userData?.assistantName} बोलत आहे. Welcome to your Assistant.`)}
              className="w-full text-left px-4 py-2 hover:bg-gray-100"
            >
              Test Speak
            </button>
          </div>
        )}
      </div>

     
<div className="w-72 h-96 flex items-center justify-center overflow-hidden rounded-2xl shadow-lg">
  <img src={userData?.assistantImage} alt="Assistant" className="h-full w-full object-cover" />
</div>

<h1 className="text-white text-xl font-semibold text-center">I'm {userData?.assistantName}</h1>

{/* Loader / Speaking GIF */}
{isSpeaking && (
  <div className="flex items-center justify-center">
    <img src={ai} alt="Speaking..." className="w-[150px]" />
  </div>
)}
{!isSpeaking && (
  <div className="flex items-center justify-center">
    <img src={loaderGif} alt="Speaking..." className="w-[150px]" />
  </div>
)}

    </div>
  );
};

export default Home;
