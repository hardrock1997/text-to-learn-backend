import mongoose from "mongoose";
 export const connectDB = async(next)=>{
    try {
    await mongoose.connect("mongodb+srv://yash1997:dbPassword1997@cluster0.ule3llq.mongodb.net/text-to-learn?retryWrites=true&w=majority")
    console.log("✅ MongoDB connection established");
}
catch(error) {
    next(error)
}
}
