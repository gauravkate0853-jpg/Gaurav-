import express from 'express';
import { askToAssistant, getCurrentUser, updateAssistant } from '../controllers/user.controller.js';
import isAuth from '../middlewares/isAuth.js';
import upload from '../middlewares/multer.js';

const useRouter = express.Router();


useRouter.get('/current',isAuth ,getCurrentUser)
useRouter.post('/update',isAuth,upload.single("assistantImage"),updateAssistant)
useRouter.post('/asktoassistant',isAuth,askToAssistant)



export default useRouter;