import mongoose from "mongoose";

const Userschema = new mongoose.Schema( 
    {
    id : { type: String, required: true, unique: true },
    email: { type: String, required: true },
    fullName: { type: String, required: true },
    });

export default mongoose.model("Users", Userschema);