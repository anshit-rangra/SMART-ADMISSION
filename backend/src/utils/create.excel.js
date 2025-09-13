import ExcelJS from "exceljs";

export const createCustomExcel = async(columns, data) => {

    const excelColumns = columns.map((name) => {
        return {header:name, key: name, width: 20}
    })

    try {
        const workbook = new ExcelJS.Workbook();
        const worksheet = workbook.addWorksheet("Students");

    worksheet.columns = excelColumns    
    data.forEach((student) => {
        worksheet.addRow(student)
    })

    worksheet.getRow(1).eachCell((cell) => {
        // Make text bold, uppercase, and increase font size
         // uppercase text
        cell.font = { bold: true, size: 13 }; // bold + font size 14
        cell.alignment = { horizontal: 'center', vertical: 'middle' }; // center horizontally & vertically
    });

    return workbook
    } catch (error) {
        console.log("Error comes when makiing a custom excel file", error)
    }


}