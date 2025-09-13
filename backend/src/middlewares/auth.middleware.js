import jwt from "jsonwebtoken"

const authMiddleware = async(req, res, next) => {
    const {token} = req.cookies;
    try {
        
    const verifyUser = await jwt.verify(token, process.env.JWT_KEY)
    req.user = verifyUser;
    next()

    } catch (error) {
        res.json({message: "User is unauthorized"})
    }

}

export default authMiddleware