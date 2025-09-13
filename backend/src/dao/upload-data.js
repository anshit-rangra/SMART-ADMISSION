import prisma from "../utils/db.prisma.js";

export const uploadDocument = async (form) => {
    try {
        const studentData = {
  id: "", // id Prisma automatically generate karega agar uuid() hai
  course: form.course || "",
  branch: form.branch || "",
  department: form.department || "",
  admissionType: form.admissionType || "",
  studentName: form.studentName || "",
  fatherName: form.fatherName || "",
  motherName: form.motherName || "",
  rollNo: form.rollNo || "",
  currentSemester: form.currentSemester || "",
  session: form.session || "",
  admissionStatus: form.admissionStatus || "",
  studentMobile: form.studentMobile || "",
  fatherMobile: form.fatherMobile || "",
  motherMobile: form.motherMobile || "",
  address: form.address || "",
  category: form.category || "",
  gender: form.gender || "",
  district: form.district || "",
  state: form.state || "",
  email: form.email || "",
  bloodGroup: form.bloodGroup || "",
  dob: form.dob || "",
  dateOfAdmission: form.dateOfAdmission || "",
  teamMember: form.teamMember || "",
  remarks: form.remarks || "",
};


        const upload = await prisma.Student.create({
            data: {
                ...studentData
            }
        })
        return upload;
    } catch (error) {
        console.log("Error comes when upload on database", error)
    }
    
}