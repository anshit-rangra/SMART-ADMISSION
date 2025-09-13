import React, { useState } from "react";
import CreatableSelect from "react-select/creatable";
import "../../styles/UploadForm.css";
import { getInfoAI, uploadForm } from "../../api/axios";
import Loader from "../../components/layout/Loader"

const UploadForm = () => {
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    course: "",
    branch: "",
    department: "",
    admissionType: "",
    studentName: "",
    fatherName: "",
    motherName: "",
    rollNo: "",
    currentSemester: "",
    session: "",
    admissionStatus: "",
    studentMobile: "",
    fatherMobile: "",
    motherMobile: "",
    address: "",
    category: "",
    gender: "",
    district: "",
    state: "",
    email: "",
    bloodGroup: "",
    dob: "",
    dateOfAdmission: "",
    teamMember: "",
    remarks: "",
  });
  const [selectedFiles, setSelectedFiles] = useState([]);

  // State for admission form photos (multiple images)
  const [admissionPhotos, setAdmissionPhotos] = useState([]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  
  const handleSelectChange = (field, newValue) => {
    setFormData({
      ...formData,
      [field]: newValue ? newValue.value : "",
    });
  };

  // Handle multiple file upload for admission form
  const handleAdmissionFormUpload = (e) => {
    setSelectedFiles(e.target.files);
    const files = Array.from(e.target.files);
    if (files.length > 0) {
      const newPhotos = files.map(file => ({
        id: Date.now() + Math.random(),
        url: URL.createObjectURL(file),
        name: file.name
      }));
      
      setAdmissionPhotos([...admissionPhotos, ...newPhotos]);
    }
  };

  // Remove a specific photo
  const removePhoto = (id) => {
    setAdmissionPhotos(admissionPhotos.filter(photo => photo.id !== id));
  };

  // Clear all photos
  const clearAllPhotos = () => {
    setAdmissionPhotos([]);
  };



  // Handle fetch data functionality
  const handleFetchData = async (e) => {
    e.preventDefault();
    
    const form = new FormData();
  for (let i = 0; i < selectedFiles.length; i++) {
    form.append("files", selectedFiles[i]); 
  }
    try {
      setLoading(true);
        const response = await getInfoAI(form);
        setLoading(false);
        if (response.status === 200) {
        setFormData({ ...formData, ...response.data.message });
        alert("Data extracted successfully!");
        } else {
        alert("Error extracting data");
        }
    } catch (error) {
      console.log(error)
    }
       };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    setLoading(true);
    const response = await uploadForm(formData);
    setLoading(false);
    if (response.status === 200) {
      alert(response.data.message || "Form submitted successfully!");
      window.location.reload();
    } else {
      alert(response.data.message || "Error submitting form");
    }
  };

  // Options for dropdowns
  const courseOptions = ["B.Sc", "B.A", "B.Com", "B.Tech", "M.Sc", "M.A", "M.Com", "M.Tech"];
  const branchOptions = ["Computer Science", "Mathematics", "Physics", "Chemistry", "Biology", "English", "History", "Economics"];
  const departmentOptions = ["Science", "Arts", "Commerce", "Engineering"];
  const categoryOptions = ["General", "OBC", "SC", "ST", "Other"];
  const genderOptions = ["Male", "Female", "Other"];
  const bloodGroupOptions = ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"];
  const admissionTypeOptions = ["First Year", "Lateral Entry", "Transfer"];
  const semesterOptions = ["1", "2", "3", "4", "5", "6", "7", "8"];
  const statusOptions = ["Active", "Inactive", "Completed", "Dropped"];

  // helper to convert array → react-select options
  const toOptions = (arr) => arr.map((opt) => ({ value: opt, label: opt }));


  if (loading) return <Loader />;

  return (
    <div className="form-container">
      <h1>Student Admission Form</h1>
      
      {/* Admission Form Photo Section - Multiple images */}
      <div className="admission-form-section">
        <h2>Admission Form Documents</h2>
        <p className="admission-form-notice">
          Upload or scan multiple pages of your admission form. All documents will be processed together.
        </p>
        
        <div className="admission-form-container">
          <div className="admission-form-upload-area">
            <div className="upload-area-content">
              <div className="upload-icon">+</div>
              <p>Drag & drop admission form pages here or click to browse</p>
              <span>Supports JPG, PNG, PDF - Multiple files allowed</span>
              
              <input
                type="file"
                id="admissionFormUpload"
                accept="image/*,.pdf"
                multiple
                onChange={handleAdmissionFormUpload}
                className="admission-file-input"
              />
              <label htmlFor="admissionFormUpload" className="admission-upload-btn">
                Select Files
              </label>
            </div>
          </div>
          
          <div className="admission-form-previews">
            {admissionPhotos.length > 0 ? (
              <>
                <div className="previews-header">
                  <h3>Uploaded Documents ({admissionPhotos.length})</h3>
                  <button 
                    type="button" 
                    className="clear-all-btn"
                    onClick={clearAllPhotos}
                  >
                    Clear All
                  </button>
                </div>
                
                <div className="previews-grid">
                  {admissionPhotos.map(photo => (
                    <div key={photo.id} className="preview-item">
                      <div className="preview-image">
                        <img src={photo.url} alt="Admission form document" />
                        <button 
                          type="button" 
                          className="remove-preview-btn"
                          onClick={() => removePhoto(photo.id)}
                        >
                          ×
                        </button>
                      </div>
                      <p className="preview-name">{photo.name}</p>
                    </div>
                  ))}
                </div>
              </>
            ) : (
              <div className="no-documents">
                <p>No documents uploaded yet</p>
              </div>
            )}
          </div>
        </div>
        
        <div className="admission-form-actions">
          
          <button type="button" className="admission-fetch-data-btn" onClick={handleFetchData}>
            Extract Data
          </button>
        </div>
      </div>

      {/* Original Form - Everything below remains exactly the same */}
      <form onSubmit={handleSubmit}>
        <div className="form-section">
          <h2>Academic Information</h2>
          <div className="form-row">
            <div className="form-group">
              <label>Course:</label>
              <CreatableSelect
                isClearable
                options={toOptions(courseOptions)}
                value={formData.course ? { value: formData.course, label: formData.course } : null}
                onChange={(newValue) => handleSelectChange("course", newValue)}
                placeholder="Select or type course"
              />
            </div>
            <div className="form-group">
              <label>Branch:</label>
              <CreatableSelect
                isClearable
                options={toOptions(branchOptions)}
                value={formData.branch ? { value: formData.branch, label: formData.branch } : null}
                onChange={(newValue) => handleSelectChange("branch", newValue)}
                placeholder="Select or type branch"
              />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Department:</label>
              <CreatableSelect
                isClearable
                options={toOptions(departmentOptions)}
                value={formData.department ? { value: formData.department, label: formData.department } : null}
                onChange={(newValue) => handleSelectChange("department", newValue)}
                placeholder="Select or type department"
              />
            </div>
            <div className="form-group">
              <label>Admission Type:</label>
              <CreatableSelect
                isClearable
                options={toOptions(admissionTypeOptions)}
                value={formData.admissionType ? { value: formData.admissionType, label: formData.admissionType } : null}
                onChange={(newValue) => handleSelectChange("admissionType", newValue)}
                placeholder="Select or type admission type"
              />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Roll No:</label>
              <input type="text" name="rollNo" value={formData.rollNo} onChange={handleChange} />
            </div>
            <div className="form-group">
              <label>Current Semester:</label>
              <CreatableSelect
                isClearable
                options={toOptions(semesterOptions)}
                value={formData.currentSemester ? { value: formData.currentSemester, label: formData.currentSemester } : null}
                onChange={(newValue) => handleSelectChange("currentSemester", newValue)}
                placeholder="Select or type semester"
              />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Session:</label>
              <input type="text" name="session" value={formData.session} onChange={handleChange} />
            </div>
            <div className="form-group">
              <label>Admission Status:</label>
              <CreatableSelect
                isClearable
                options={toOptions(statusOptions)}
                value={formData.admissionStatus ? { value: formData.admissionStatus, label: formData.admissionStatus } : null}
                onChange={(newValue) => handleSelectChange("admissionStatus", newValue)}
                placeholder="Select or type status"
              />
            </div>
          </div>
        </div>

        <div className="form-section">
          <h2>Personal Information</h2>
          <div className="form-row">
            <div className="form-group">
              <label>Student Name:</label>
              <input type="text" name="studentName" value={formData.studentName} onChange={handleChange} />
            </div>
            <div className="form-group">
              <label>Date of Birth:</label>
              <input type="text" name="dob" placeholder="YYYY-MM-DD or DD/MM/YYYY" value={formData.dob} onChange={handleChange} />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Father's Name:</label>
              <input type="text" name="fatherName" value={formData.fatherName} onChange={handleChange} />
            </div>
            <div className="form-group">
              <label>Mother's Name:</label>
              <input type="text" name="motherName" value={formData.motherName} onChange={handleChange} />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Gender:</label>
              <CreatableSelect
                isClearable
                options={toOptions(genderOptions)}
                value={formData.gender ? { value: formData.gender, label: formData.gender } : null}
                onChange={(newValue) => handleSelectChange("gender", newValue)}
                placeholder="Select or type gender"
              />
            </div>
            <div className="form-group">
              <label>Category:</label>
              <CreatableSelect
                isClearable
                options={toOptions(categoryOptions)}
                value={formData.category ? { value: formData.category, label: formData.category } : null}
                onChange={(newValue) => handleSelectChange("category", newValue)}
                placeholder="Select or type category"
              />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Blood Group:</label>
              <CreatableSelect
                isClearable
                options={toOptions(bloodGroupOptions)}
                value={formData.bloodGroup ? { value: formData.bloodGroup, label: formData.bloodGroup } : null}
                onChange={(newValue) => handleSelectChange("bloodGroup", newValue)}
                placeholder="Select or type blood group"
              />
            </div>
            <div className="form-group">
              <label>Email:</label>
              <input type="email" name="email" value={formData.email} onChange={handleChange} />
            </div>
          </div>
        </div>

        <div className="form-section">
          <h2>Contact Information</h2>
          <div className="form-row">
            <div className="form-group">
              <label>Student Mobile:</label>
              <input type="tel" name="studentMobile" value={formData.studentMobile} onChange={handleChange} />
            </div>
            <div className="form-group">
              <label>Father's Mobile:</label>
              <input type="tel" name="fatherMobile" value={formData.fatherMobile} onChange={handleChange} />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Mother's Mobile:</label>
              <input type="tel" name="motherMobile" value={formData.motherMobile} onChange={handleChange} />
            </div>
            <div className="form-group full-width">
              <label>Address:</label>
              <textarea name="address" value={formData.address} onChange={handleChange} rows="3" />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>District:</label>
              <input type="text" name="district" value={formData.district} onChange={handleChange} />
            </div>
            <div className="form-group">
              <label>State:</label>
              <input type="text" name="state" value={formData.state} onChange={handleChange} />
            </div>
          </div>
        </div>

        <div className="form-section">
          <h2>Additional Information</h2>
          <div className="form-row">
            <div className="form-group">
              <label>Date of Admission:</label>
              <input type="text" name="dateOfAdmission" placeholder="YYYY-MM-DD or DD/MM/YYYY" value={formData.dateOfAdmission} onChange={handleChange} />
            </div>
            <div className="form-group">
              <label>Team Member:</label>
              <input type="text" name="teamMember" value={formData.teamMember} onChange={handleChange} />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group full-width">
              <label>Remarks:</label>
              <textarea name="remarks" value={formData.remarks} onChange={handleChange} rows="3" />
            </div>
          </div>
        </div>

        <div className="form-actions">
          <button type="submit" className="submit-btn">Submit</button>
          <button
            type="button"
            className="reset-btn"
            onClick={() =>
              setFormData({
                course: "",
                branch: "",
                department: "",
                admissionType: "",
                studentName: "",
                fatherName: "",
                motherName: "",
                rollNo: "",
                currentSemester: "",
                session: "",
                admissionStatus: "",
                studentMobile: "",
                fatherMobile: "",
                motherMobile: "",
                address: "",
                category: "",
                gender: "",
                district: "",
                state: "",
                email: "",
                bloodGroup: "",
                dob: "",
                dateOfAdmission: "",
                teamMember: "",
                remarks: "",
              })
            }
          >
            Reset
          </button>
        </div>
      </form>
    </div>
  );
};

export default UploadForm;