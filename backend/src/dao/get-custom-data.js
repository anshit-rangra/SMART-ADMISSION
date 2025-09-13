import prisma from "../utils/db.prisma.js";

export const getCustomData = async (selectedColumns, filters) => {
    try {
        const response = await prisma.Student.findMany({
            select: selectedColumns, 
            where: filters
        })

        return response;

    } catch (error) {
        console.log("Error comes when get custom data from database", error)
    }
}