// import user from "../models/user.js";
// import bcrypt from "bcryptjs";


// export const signupUser =async(req,res)=>{
// try{
// const{name,email,password}=req.body;
// const userExists = await User.findOne({email});
// if(userExists){
//     return res.status(400).json({message:"User already exists"});
// }
// const hasPassword =await bcrypt.hash(password,10);

// await user.create({
//     name,
//     email,
//     password: hashPassword
// });
// res.json({
//     message:"user registered successfully"
// });

// }
// catch(error)
// {
//     res.status(500).json({message: "Server error",error});
// }
// };
import User from '../models/User.js'; // ✅ this was missing

export const signupUser = async (req, res) => {
    try {
        const { name, email, password } = req.body;

        if (!name || !email || !password) {
            return res.status(400).json({ message: "All fields are required" });
        }

        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return res.status(400).json({ message: "User already exists" });
        }

        const newUser = new User({ name, email, password });
        const savedUser = await newUser.save();

        res.status(201).json(savedUser);

    } catch (error) {
        console.error("signupUser error:", error);
        res.status(500).json({ message: "Server error", error: error.message });
    }
};