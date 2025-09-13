import { getCustomData } from "../dao/get-custom-data.js";
import { uploadDocument } from "../dao/upload-data.js";
import analizeImage from "../services/ai.service.js"
import { createCustomExcel } from "../utils/create.excel.js";


const CheckImages = async (req, res) => {
    

    if(!req.files || req.files.length === 0) return res.status(400).json({message: "No files were uploaded."})
    const response = await analizeImage(req.files)
    const cleanJson = response.content.replace(/```json\n?/, "").replace(/```$/, "");  
    const data = JSON.parse(cleanJson);
    
    res.json({message:data})
}

const UploadOnDb = async (req, res) => {
    const form = req.body;

    const response = await uploadDocument(form)

    if(!response) return res.json({message: "Error while uploading on Database"})

    res.json({message: "Data is added sucessfully", data: response})


}

const CustomExcelFile = async (req, res) => {
    const {columns, filters} = req.body;

    const cleanedFilter = Object.fromEntries(
        Object.entries(filters).filter(([_, v]) => v !== null && v !== undefined)
      );

    const selectedColumns = Object.keys(columns).filter(key => columns[key] === true);

    const customData = await getCustomData(columns, cleanedFilter)

    const workbook = await createCustomExcel(selectedColumns, customData) 

    res.setHeader(
        "Content-Type",
        "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
    );
    res.setHeader("Content-Disposition", `attachment; filename=students.xlsx`);

    await workbook.xlsx.write(res);
    res.end()



}

export default { CheckImages, UploadOnDb, CustomExcelFile }