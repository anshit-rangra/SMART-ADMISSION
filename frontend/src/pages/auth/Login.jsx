import "../../styles/login.css";
import { FaPalette, FaGem, FaUser, FaLock, FaEye, FaEyeSlash } from "react-icons/fa";
import { useState } from "react";
import { loginUser } from "../../api/axios";
import Loader from "../../components/layout/Loader";

const LoginPage = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [data, setData] = useState({
    username: "",
    password: "",
  });

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    
    setIsLoading(true);

    const response = await loginUser(data);
    
    setIsLoading(false);
    if(response.status === 200) {
      alert(response.data.message);
      window.location.reload();
    }else {
      alert(response.data.message);
    }
  };

  if (isLoading) return <Loader />;

  return (
    <main className="body">
      <div className="login-container">
        <div className="design-side">
          <div className="circle circle-1"></div>
          <div className="circle circle-2"></div>
          <div className="design-content">
            <div className="art-icon">
              <FaPalette />
            </div>
            <h2>Elegance Redefined</h2>
            <p>Experience the perfect blend of style and functionality with our exclusive platform designed for discerning users.</p>
          </div>
        </div>
        
        <div className="form-side">
          <div className="logo">
            <FaGem className="logo-icon" />
            LUXURY ACCESS
          </div>
          
          <h1>Welcome Back</h1>
          <p className="subtitle">Sign in to continue your journey</p>
          
          <form onSubmit={handleFormSubmit}>
            <div className="input-group">
              <label htmlFor="username">Username</label>
              <FaUser   className="input-icon" />
              <input
                type="text"
                id="username"
                placeholder="Enter your username"
                required
                value={data.username}
                onChange={(e) => setData({...data, username: e.target.value})}
              />
            </div>
            
            <div className="input-group">
              <label htmlFor="password">Password</label>
              <FaLock className="input-icon" />
              <input
                type={showPassword ? "text" : "password"}
                id="password"
                placeholder="Enter your password"
                required
                value={data.password}
                onChange={(e) => setData({...data, password: e.target.value})}
              />
              <span className="password-toggle" onClick={togglePasswordVisibility}>
                {showPassword ? <FaEyeSlash /> : <FaEye />}
              </span>
            </div>
            
            <div className="remember-forgot">
              <a href="#" className="forgot">Forgot Password?</a>
            </div>
            
            <button type="submit" className="login-btn">Sign In</button>
          </form>
          
          
          
          <div className="signup-link">
            Don't have an account? <a href="/register">Sign up now</a>
          </div>
        </div>
      </div>
    </main>
  );
};

export default LoginPage;