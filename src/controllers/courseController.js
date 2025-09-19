import { User} from "../models/user.js";
import { Course } from "../models/course.js";

export const courses = async (req,res,next)=>{
  try {
    const userObj = {
    sub:req.user.sub,
    email:req.user.email,
    name:req.user.name,
    picture:req.user.picture
  }
  let user = await User.findOne({ sub: userObj.sub });
  if(!user) {
    res.json({registered: false,course:[]})
  }
  else {
    console.log("ℹ️ User already exists:");
  }
  const courses = await Course.find({ creator: userObj.email }).sort({ createdAt: -1 });
  res.json({ courses, registered:true });
  }
  catch(error) {
    next(error)
  }
}
