import { response } from "express";
import geminiResponse from "../gemini.js";
import User from "../models/user.model.js";
import moment from "moment";

export const getCurrentUser = async (req, res) => {
    try {
        const userId = req.userId;
        const user=await User.findById(userId).select("-password");
        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }
        return res.status(200).json(user);
    } catch (error) {
        
       
        return res.status(500).json({ message: `Error fetching current user: ${error}` });
    }
}
export const updateAssistant = async (req,res)=>{
    try {
        const {assistantName,imageUrl}=req.body
        let assistantImage;
        if (req.file) {
            assistantImage= await uploadOnCloudinary(req.file.path)
        }
        else{
           assistantImage = imageUrl 
        }

        const user = await User.findByIdAndUpdate(req.userId,{
            assistantName,assistantImage
        },{new:true}).select("-password")
        return res.status(200).json(user)
            
        

    } catch (error) {
        return res.status(500).json({ message: ` ${error}` });
        
    }
}
export const askToAssistant = async (req, res) => {
  try {
    const { command } = req.body;
    if (!command) return res.status(400).json({ response: "Command is required!" });

    const user = await User.findById(req.userId);
    user.history.push(command)
    user.save()
    if (!user) return res.status(404).json({ response: "User not found!" });

    const userName = user.name;
    const assistantName = user.assistantName;

    const result = await geminiResponse(command, userName, assistantName);
    console.log("✅ Gemini Raw Response:", result);

    const jsonMatch = result?.match(/{[\s\S]*}/);
    if (!jsonMatch) {
      console.log("❌ Gemini JSON not found!");
      return res.status(400).json({ response: "Sorry, I can't understand your command." });
    }

    const gemResult = JSON.parse(jsonMatch[0]);
    const { type, userInput, response: gemResponse } = gemResult;

    console.log("✅ Gemini Parsed Type:", type);

    switch (type) {
      case 'get-date':
        return res.json({ type, userInput, response: `Current date is ${moment().format("YYYY-MM-DD")}` });

      case 'get-time':
        return res.json({ type, userInput, response: `Current time is ${moment().format("hh:mmA")}` });

      case 'get-day':
        return res.json({ type, userInput, response: `Today is ${moment().format("dddd")}` });

      case 'get-month':
        return res.json({ type, userInput, response: `Current month is ${moment().format("MMMM")}` });

      case 'general':
      case 'genral':
      case 'youtube_search':
      case 'google_search':
      case 'youtube_play':
      case 'calculator_open':
      case 'instagram_open':
      case 'facebook_open':
      case 'weather-show':
        return res.json({ type, userInput, response: gemResponse });

      default:
        console.log("❌ Unrecognized Command Type:", type);
        return res.status(400).json({ response: "I didn't understand that command." });
    }

  } catch (error) {
    console.error("❌ askToAssistant Error:", error);
    return res.status(500).json({ response: "Something went wrong!" });
  }
};
