import "../../styles/changePassword.css";
import { FaGem, FaLock, FaEye, FaEyeSlash, FaArrowLeft } from "react-icons/fa";
import { useState } from "react";
import { changePassword } from "../../api/axios";
import { useNavigate } from "react-router-dom";
import Loader from "../../components/layout/Loader"

const ChangePassword = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [showOldPassword, setShowOldPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [data, setData] = useState({oldPassword: "", newPassword: "", confirmPassword: ""});
  const navigate = useNavigate();

  const toggleOldPasswordVisibility = () => {
    setShowOldPassword(!showOldPassword);
  };

  const toggleNewPasswordVisibility = () => {
    setShowNewPassword(!showNewPassword);
  };

  const toggleConfirmPasswordVisibility = () => {
    setShowConfirmPassword(!showConfirmPassword);
  };

  const handleSubmitForm = async(e) => {
    e.preventDefault()
    if(data.newPassword !== data.confirmPassword) {
      alert("New password and confirm password do not match");
      return;
    }

    setIsLoading(true);
    const response = await changePassword({oldPassword: data.oldPassword, newPassword: data.newPassword})
    setIsLoading(false);
    if(response.status === 200) {
      alert(response.data.message);
      navigate("/");
    }else {
      alert(response.data.message);
    }
  }

  if (isLoading) return <Loader />

  return (
    <main className="change-password-body">
      <div className="change-password-container">
        <div className="change-password-form">
          <div onClick={() => navigate("/")} className="change-password-back">
            <FaArrowLeft /> <span>Back</span>
          </div>
          
          <div className="change-password-logo">
            <FaGem className="change-password-logo-icon" />
            LUXURY ACCESS
          </div>
          
          <h1 className="change-password-title">Change Password</h1>
          <p className="change-password-subtitle">Secure your account with a new password</p>
          
          <form onSubmit={handleSubmitForm}>
            <div className="change-password-input-group">
              <label htmlFor="oldPassword">Current Password</label>
              <FaLock className="change-password-input-icon" />
              <input
                type={showOldPassword ? "text" : "password"}
                id="oldPassword"
                placeholder="Enter your current password"
                required
                value={data.oldPassword}
                onChange={(e) => setData({...data, oldPassword: e.target.value})}
              />
              <span className="change-password-toggle" onClick={toggleOldPasswordVisibility}>
                {showOldPassword ? <FaEyeSlash /> : <FaEye />}
              </span>
            </div>
            
            <div className="change-password-input-group">
              <label htmlFor="newPassword">New Password</label>
              <FaLock className="change-password-input-icon" />
              <input
                type={showNewPassword ? "text" : "password"}
                id="newPassword"
                placeholder="Create a new password"
                required
                value={data.newPassword}
                onChange={(e) => setData({...data, newPassword: e.target.value})}
              />
              <span className="change-password-toggle" onClick={toggleNewPasswordVisibility}>
                {showNewPassword ? <FaEyeSlash /> : <FaEye />}
              </span>
            </div>

            <div className="change-password-input-group">
              <label htmlFor="confirmPassword">Confirm New Password</label>
              <FaLock className="change-password-input-icon" />
              <input
                type={showConfirmPassword ? "text" : "password"}
                id="confirmPassword"
                placeholder="Re-enter your new password"
                required
                value={data.confirmPassword}
                onChange={(e) => setData({...data, confirmPassword: e.target.value})}
              />
              <span className="change-password-toggle" onClick={toggleConfirmPasswordVisibility}>
                {showConfirmPassword ? <FaEyeSlash /> : <FaEye />}
              </span>
            </div>
            
            <button type="submit" className="change-password-btn">Update Password</button>
          </form>
          
          <div className="change-password-link">
            Remember your password? <a href="#">Sign in</a>
          </div>
        </div>
      </div>
    </main>
  );
};

export default ChangePassword;