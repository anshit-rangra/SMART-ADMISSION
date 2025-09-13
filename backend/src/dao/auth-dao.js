import prisma from "../utils/db.prisma.js"

export const findUser = async (username) => {
    try {
        const userExists = await prisma.user.findUnique({
            where: {
                username: username
            }
        })
        return userExists
    } catch (error) {
        console.log("error while fetch user on database", error)
    }
}

export const createUser = async(username, hashPassword) => {
    try {
        const newUser = await prisma.user.create({
            data: {
                username,
                password: hashPassword
            }
        })
        return newUser
    } catch (error) {
        console.log("error while create user on database", error)
    }
}

export const updateUserPassword = async (username, password) => {
    try {
        const response =  await prisma.user.update({
            where: {
                username: username
            },
            data: {
                password: password
            }
        })
        
        return response;

    } catch (error) {
        console.log("Error come while updating the user password", error)
    }
}
