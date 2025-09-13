import registerSchema from "../schemas/user.schema.js"

const validateUser = async (req, res, next) => {
    try {
        req.body = registerSchema.parse(req.body)
        next()
    } catch (err) {
        res.json({message: err.errors[0].message})
    }
}

export default validateUser