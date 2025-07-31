import { v2 as cloudinary } from 'cloudinary';
import fs from 'fs'
const uploadOnCloudinary = async (filePath) => {

      cloudinary.config({ 
        cloud_name: 'db5wbjz3m', 
        api_key: '694182671663389', 
        api_secret: '<lBGLuyAo5UpdrJoEMCWEkhZEWYQ>' // Click 'View API Keys' above to copy your API secret
    });
    try {
        const uploadResult = await cloudinary.uploader
       .upload(filePath)
       fs.unlinkSync(filePath)
        return uploadResult.secure_url; // Return the secure URL of the uploaded image
    } catch (error) {
         fs.unlinkSync(filePath)
         return res.status(500).json({message:"cloudinary error"})

    }
}
export default uploadOnCloudinary