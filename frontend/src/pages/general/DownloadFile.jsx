import React, { useState } from 'react';
import { getCustomFile } from '../../api/axios';
import Loader from '../../components/layout/Loader'

const DownloadFile = () => {
  const [loading, setLoading] = useState(false);
  // State for checkboxes
  const [columns, setColumns] = useState({
    id: false,
    course: false,
    branch: false,
    department: false,
    admissionType: false,
    studentName: false,
    fatherName: false,
    motherName: false,
    rollNo: false,
    currentSemester: false,
    session: false,
    admissionStatus: false,
    studentMobile: false,
    fatherMobile: false,
    motherMobile: false,
    address: false,
    category: false,
    gender: false,
    district: false,
    state: false,
    email: false,
    bloodGroup: false,
    dob: false,
    dateOfAdmission: false,
    teamMember: false,
    remarks: false,
    createdAt: false
  });

  // State for filters
  const [filters, setFilters] = useState({
    course: null,
    branch: null,
    department: null,
    currentSemester: null,
    category: null,
    gender: null,
    bloodGroup: null
  });

  // Handle checkbox changes
  const handleCheckboxChange = (e) => {
    const { name, checked } = e.target;
    setColumns(prev => ({
      ...prev,
      [name]: checked
    }));
  };

  // Handle filter changes
  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    setFilters(prev => ({
      ...prev,
      [name]: value === '' ? null : value
    }));
  };

  // Handle form submission
const handleSubmit = async (e) => {
  e.preventDefault();

  setLoading(true);

  // API call to get the file

  const { data, status } = await getCustomFile({ columns, filters });

  setLoading(false);

  if (status === 200) {
    // Blob banana
    const blob = new Blob([data], {
      type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
    });

    // Temporary URL create karo
    const url = window.URL.createObjectURL(blob);

    // Anchor tag create karke trigger karo
    const link = document.createElement("a");
    link.href = url;
    link.setAttribute("download", "students.xlsx"); // file name
    document.body.appendChild(link);
    link.click();

    // Cleanup
    document.body.removeChild(link);
    window.URL.revokeObjectURL(url);
  } else {
    console.error("Download failed", status);
  }
};


  // Options for dropdowns (sample data)
  const filterOptions = {
    course: [
      "B.Tech",
      "M.Tech",
      "BCA",
      "MCA & MCA (AI & Data Science)",
      "B.Sc (IT)/CS",
      "M.Sc (IT)",
      "PGDCA",
      "DCA",
      "B.Com (Hons)",
      "M.Com",
      "MBA",
      "MBA (BBA+MBA) Integrated Course",
      "BBA",
      "BHMCT",
      "Diploma in Food Production/Bakery & Confectionary",
      "M.Sc Hotel Management",
      "B.Sc/B.Sc-Hons",
      "B.Sc Yoga Science",
      "M.Sc Yoga Science",
      "M.Sc (Physical, Zoology, Chemistry, Botany, Microbiology, Mathematics)",
      "M.Sc (Microbiology, Medical Microbiology, Pharmaceutical Chemistry)",
      "M.Sc (Physics, Chemistry & Mathematics)",
      "B.Sc MLT & B.Sc Medical Microbiology",
      "Diploma & PG Diploma in Yoga & Naturopathy",
      "B. Pharmacy/Lateral Entry (Allopathy/Ayurveda)",
      "D. Pharmacy (Allopathy/Ayurveda)",
      "M. Pharmacy (Ayurveda/Pharmacognosy/Pharmaceutics)",
      "M.Sc Co-vigilance & Clinical Research",
    ],
    branch: [
      "Computer Science",
      "ME",
      "CE",
      "AI & Data Science",
      "IT",
      "CS",
      "Commerce",
      "Hotel Management",
      "Physics",
      "Chemistry",
      "Botany",
      "Zoology",
      "Microbiology",
      "Mathematics",
      "Medical Microbiology",
      "Pharmaceutical Chemistry",
      "Medical Laboratory Technology",
      "Yoga & Naturopathy",
      "Allopathy",
      "Ayurveda",
      "Pharmacognosy",
      "Pharmaceutics",
      "Co-vigilance & Clinical Research",
    ],
    department: [
      "Engineering & Technology",
      "Computer Science",
      "Commerce & Management",
      "Hotel Management & Tourism",
      "Science",
      "Health & Allied Science",
      "Pharmacy",
      "Yoga & Naturopathy",
    ],
    currentSemester: ['1', '2', '3', '4', '5', '6', '7', '8'],
    category: ['General', 'OBC', 'SC', 'ST'],
    gender: ['Male', 'Female'],
    bloodGroup: ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-']
  };

  if (loading) return <Loader />

  return (
    <div className="download-form-container" style={{ 
      maxWidth: '1000px', 
      margin: '0 auto', 
      padding: '20px',
      fontFamily: 'Arial, sans-serif',
      backgroundColor: '#f9f9f9',
      borderRadius: '8px'
    }}>
      <h2 style={{ 
        color: '#B98650', 
        textAlign: 'center',
        marginBottom: '30px'
      }}>
        Data Export Options
      </h2>
      
      <form onSubmit={handleSubmit} style={{ backgroundColor: 'white', padding: '25px', borderRadius: '8px', boxShadow: '0 2px 10px rgba(0,0,0,0.1)' }}>
        
        {/* Columns Selection Section */}
        <div style={{ marginBottom: '30px' }}>
          <h3 style={{ color: '#AF9164', borderBottom: '2px solid #AF9164', paddingBottom: '8px' }}>
            Select Columns to Include
          </h3>
          
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', gap: '15px' }}>
            {Object.entries(columns).map(([key, value]) => (
              <div key={key} style={{ display: 'flex', alignItems: 'center' }}>
                <input
                  type="checkbox"
                  id={key}
                  name={key}
                  checked={value}
                  onChange={handleCheckboxChange}
                  style={{ 
                    marginRight: '10px',
                    accentColor: '#B98650'
                  }}
                />
                <label htmlFor={key} style={{ 
                  textTransform: 'capitalize',
                  color: '#555'
                }}>
                  {key.replace(/([A-Z])/g, ' $1')}
                </label>
              </div>
            ))}
          </div>
        </div>
        
        {/* Filters Section */}
        <div style={{ marginBottom: '30px' }}>
          <h3 style={{ color: '#AF9164', borderBottom: '2px solid #AF9164', paddingBottom: '8px' }}>
            Apply Filters
          </h3>
          
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', gap: '20px' }}>
            {Object.entries(filters).map(([key, value]) => (
              <div key={key}>
                <label htmlFor={`filter-${key}`} style={{ 
                  display: 'block', 
                  marginBottom: '8px',
                  fontWeight: 'bold',
                  color: '#555',
                  textTransform: 'capitalize'
                }}>
                  {key.replace(/([A-Z])/g, ' $1')}
                </label>
                <select
                  id={`filter-${key}`}
                  name={key}
                  value={value || ''}
                  onChange={handleFilterChange}
                  style={{
                    width: '100%',
                    padding: '10px',
                    borderRadius: '4px',
                    border: '1px solid #ddd',
                    backgroundColor: '#f8f8f8',
                    color: '#333'
                  }}
                >
                  <option value="">All</option>
                  {filterOptions[key]?.map(option => (
                    <option key={option} value={option}>{option}</option>
                  ))}
                </select>
              </div>
            ))}
          </div>
        </div>
        
        {/* Submit Button */}
        <div style={{ textAlign: 'center' }}>
          <button 
            type="submit"
            style={{
              backgroundColor: '#B98650',
              color: 'white',
              padding: '12px 30px',
              border: 'none',
              borderRadius: '4px',
              fontSize: '16px',
              cursor: 'pointer',
              fontWeight: 'bold',
              transition: 'background-color 0.3s'
            }}
            onMouseOver={(e) => e.target.style.backgroundColor = '#AF9164'}
            onMouseOut={(e) => e.target.style.backgroundColor = '#B98650'}
          >
            Download Data
          </button>
        </div>
      </form>
    </div>
  );
};

export default DownloadFile;