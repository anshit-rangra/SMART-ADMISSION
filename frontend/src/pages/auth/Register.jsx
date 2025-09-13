import "../../styles/register.css";
import { FaPalette, FaGem, FaUser, FaLock, FaEye, FaEyeSlash, FaKey } from "react-icons/fa";
import { useState } from "react";
import { registerUser } from "../../api/axios";
import Loader from "../../components/layout/Loader";

const Register = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [showKey, setShowKey] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [data, setData] = useState({
    username: "",
    password: "", 
    key: "", 
  })

  const onSubmitForm = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    const response = await registerUser(data);
    setIsLoading(false);
    if(response.status === 201) {
      window.location.reload();
    }else {
      alert(response.data.message);
    }
  }

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  const toggleKeyVisibility = () => {
    setShowKey(!showKey);
  };

  if (isLoading) return <Loader />;

  return (
    <main className="body">
      <div className="auth-container">
        <div className="design-side">
          <div className="circle circle-1"></div>
          <div className="circle circle-2"></div>
          <div className="design-content">
            <div className="art-icon">
              <FaPalette />
            </div>
            <h2>Join Our Community</h2>
            <p>Become part of our exclusive platform and unlock a world of premium features and experiences.</p>
          </div>
        </div>
        
        <div className="form-side">
          <div className="logo">
            <FaGem className="logo-icon" />
            LUXURY ACCESS
          </div>
          
          <h1>Create Account</h1>
          <p className="subtitle">Sign up to start your journey</p>
          
          <form onSubmit={onSubmitForm} >
            <div className="input-group">
              <label htmlFor="username">Username</label>
              <FaUser className="input-icon" />
              <input
                type="text"
                id="username"
                placeholder="Choose a username"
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
                placeholder="Create a password"
                required
                value={data.password}
                onChange={(e) => setData({...data, password: e.target.value})}
              />
              <span className="password-toggle" onClick={togglePasswordVisibility}>
                {showPassword ? <FaEyeSlash /> : <FaEye />}
              </span>
            </div>

            <div className="input-group">
              <label htmlFor="accessKey">Access Key</label>
              <FaKey className="input-icon" />
              <input
                type={showKey ? "text" : "password"}
                id="accessKey"
                placeholder="Enter access key"
                required
                value={data.key}
                onChange={(e) => setData({...data, key: e.target.value})}
              />
              <span className="password-toggle" onClick={toggleKeyVisibility}>
                {showKey ? <FaEyeSlash /> : <FaEye />}
              </span>
            </div>
            
            <button type="submit" className="auth-btn">Create Account</button>
          </form>
          
          
          <div className="auth-link">
            Already have an account? <a href="/login">Sign in</a>
          </div>
        </div>
      </div>
    </main>
  );
};

export default Register;