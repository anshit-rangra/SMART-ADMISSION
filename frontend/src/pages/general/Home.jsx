
import { FaDownload, FaSearch, FaRobot, FaFileExcel } from "react-icons/fa";
import { MdDocumentScanner } from "react-icons/md";
import Cookies from "js-cookie";
import "../../styles/home.css";
import {  useNavigate } from "react-router-dom";

const Home = () => {
  const token = Cookies.get("token");
  const navigate = useNavigate()
  return (
    <div className="landing-container">
      
      {/* Hero Section */}
      <section id="home" className="hero">
        <div className="hero-content">
          <div className="hero-text">
            <h1>Transform Documents into <span className="highlight">Actionable Data</span> with AI</h1>
            <p>Our advanced AI technology scans, reads, and extracts valuable information from your documents directly into Excel format with unparalleled accuracy.</p>
            <div className="hero-buttons">
              <button onClick={() => token ? navigate("/upload-file") : navigate("/login")} className="btn scan-btn">
                <FaSearch className="btn-icon" />
                {token ? "Scan Documents" : "Login yourself"}
                <span className="btn-shine"></span>
              </button>
              <button onClick={() => token ? navigate("/excel-file") : navigate("/register")} className="btn download-btn">
                <FaDownload className="btn-icon" />
                {token ? "Export to Excel" : "Register yourself"}
                <span className="btn-shine"></span>
              </button>
            </div>
            <div className="hero-stats">
              <div className="stat">
                <h3>99.7%</h3>
                <p>Accuracy Rate</p>
              </div>
              <div className="stat">
                <h3>50k+</h3>
                <p>Documents Processed</p>
              </div>
              <div className="stat">
                <h3>2.5s</h3>
                <p>Average Processing Time</p>
              </div>
            </div>
          </div>
          <div className="hero-image">
            <div className="image-container">
              <img src="https://imgs.search.brave.com/YiAlcY4VRD_0Bu2VpMZK4dXBy_bdAiKFr9HrVGR8eds/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9pbWcu/ZnJlZXBpay5jb20v/cHJlbWl1bS1waG90/by9hcnRpZmljaWFs/LWludGVsbGlnZW5j/ZS1jeWJlci1odW1h/bi1icm93bi10b25l/cy1iYWNrZ3JvdW5k/XzEyMDQ0NTAtOTA2/Ni5qcGc" alt="AI Document Processing" />
              <div className="floating-element el-1">
                <MdDocumentScanner />
                <p>Scan Document</p>
              </div>
              <div className="floating-element el-2">
                <FaRobot />
                <p>AI Processing</p>
              </div>
              <div className="floating-element el-3">
                <FaFileExcel />
                <p>Excel Output</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="features">
        <h2>Powerful AI Document Processing</h2>
        <div className="features-grid">
          <div className="feature-card">
            <div className="feature-icon" style={{background: "rgba(185, 134, 80, 0.1)"}}>
              <MdDocumentScanner  style={{color: "#B98650"}} />
            </div>
            <h3>Scan Documents</h3>
            <p>Use your scanner or smartphone camera to digitize physical documents with crystal clarity.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon" style={{background: "rgba(175, 145, 100, 0.1)"}}>
              <FaRobot style={{color: "#AF9164"}} />
            </div>
            <h3>AI Reads Content</h3>
            <p>Our advanced AI algorithms accurately read and interpret text, tables, and data from your documents.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon" style={{background: "rgba(185, 134, 80, 0.1)"}}>
              <FaFileExcel style={{color: "#B98650"}} />
            </div>
            <h3>Excel Data in One Click</h3>
            <p>Export structured data directly to Excel format with perfect formatting and organization.</p>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="how-it-works">
        <h2>How It Works</h2>
        <div className="steps">
          <div className="step">
            <div className="step-number">1</div>
            <h3>Upload or Scan</h3>
            <p>Upload digital files or scan physical documents using our mobile app or compatible scanner.</p>
          </div>
          <div className="step">
            <div className="step-number">2</div>
            <h3>AI Processing</h3>
            <p>Our AI analyzes, categorizes, and extracts all relevant data with industry-leading accuracy.</p>
          </div>
          <div className="step">
            <div className="step-number">3</div>
            <h3>Review & Export</h3>
            <p>Review the extracted information and export to Excel with a single click.</p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta">
        <div className="cta-content">
          <h2>Ready to Revolutionize Your Document Processing?</h2>
          <p>Join thousands of businesses that save hours of manual work with our AI technology.</p>
          <div className="cta-buttons">
            <button onClick={() => { navigate("/upload-file") }} className="btn scan-btn">
              <FaSearch className="btn-icon" />
              Start Scanning Now
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <p>Designed and Developed by <a className="footer-link" href="https://www.linkedin.com/in/anshit-rangra/" target="_blank">Anshit Rangra</a></p>
      </footer>
    </div>
  );
};

export default Home;