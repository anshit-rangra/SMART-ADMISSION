import prisma from "../utils/db.prisma.js"
import jwt from 'jsonwebtoken';
import bcrypt from 'bcrypt'
import { createUser, findUser, updateUserPassword } from "../dao/auth-dao.js";

const registerUser = async (req, res) => {
    const {username, password, key} = req.body;

    if (key !== process.env.REGISTER_KEY) return res.status(401).json({message:"unauthorized ! the key is wrong"})

    const userExists = await findUser(username)

    if(!!userExists) return res.status(409).json({message:"User is already register"})

    const hashPassword = await bcrypt.hash(password, 10)

    const newUser = await createUser(username, hashPassword)

    const token = jwt.sign({
        id: newUser.id,
        username: newUser.username
        
    }, process.env.JWT_KEY, {expiresIn:"1d"})

    res.cookie("token", token, {maxAge: 24 * 60 * 60 * 1000})

    res.status(201).json({message: "User is created sucessfully", user: newUser, token: token})

}

const loginUser = async (req, res) => {
    const {username, password} = req.body;

    const userExists = await findUser(username)
    
    if(!userExists) return res.status(404).json({message: "User is not register"})
        
    const comparePassword = await bcrypt.compare(password, userExists.password)
    
    if(!comparePassword) return res.json({message:"Invalid Credentials"})
        
    const token = jwt.sign({
        id: userExists.id,
        username: userExists.username
    }, process.env.JWT_KEY, {expiresIn:"1d"})

    res.cookie("token", token, {maxAge: 24 * 60 * 60 * 1000})
    res.json({message:"User is loggedIn sucessfully",token })
}

const logoutUser = async (req, res) => {
    try {
        
      res.clearCookie('token')
  
      return res.status(200).json({ message: "Logged out successfully" });
    } catch (error) {
      console.error("Logout error:", error);
      return res.status(500).json({ message: "Server error during logout" });
    }
  };

const changePassword = async (req, res) => {
    const {oldPassword, newPassword} = req.body;

    const user = await findUser(req.user.username)

    const comparePassword = await bcrypt.compare(oldPassword, user.password)

    if(!comparePassword) return res.status(401).json({message: "Wrong password"})

    const hashPassword = await bcrypt.hash(newPassword, 10)
    
    try {
       await updateUserPassword(req.user.username, hashPassword)
    
        res.json({message: "Password changed sucessfully"})
    } catch (error) {
        res.json({message: "database error"})
    }

    
}

export default { registerUser, loginUser, logoutUser, changePassword }