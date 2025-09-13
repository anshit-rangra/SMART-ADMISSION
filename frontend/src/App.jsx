import { Navigate, Route, BrowserRouter as Router, Routes } from "react-router-dom"
import { Suspense, lazy } from "react"
import Cookies from "js-cookie"
import Navbar from "./components/layout/Navbar"
import Loader from "./components/layout/Loader"

// ✅ Lazy imports
const Home = lazy(() => import("./pages/general/Home"))
const Register = lazy(() => import("./pages/auth/Register"))
const Login = lazy(() => import("./pages/auth/Login"))
const ChangePassword = lazy(() => import("./pages/auth/ChangePassword"))
const DownloadFile = lazy(() => import("./pages/general/DownloadFile"))
const UploadForm = lazy(() => import("./pages/general/UploadForm"))

const App = () => {
  const token = Cookies.get("token")

  return (
    <Router>
      <Navbar />
      {/* Suspense wrapper with fallback loader */}
      <Suspense fallback={<Loader />}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route
            path="/register"
            element={token ? <Navigate to="/" /> : <Register />}
          />
          <Route
            path="/login"
            element={token ? <Navigate to="/" /> : <Login />}
          />
          <Route
            path="/change-password"
            element={token ? <ChangePassword /> : <Navigate to="/login" />}
          />
          <Route
            path="/excel-file"
            element={token ? <DownloadFile /> : <Navigate to="/login" />}
          />
          <Route
            path="/upload-file"
            element={token ? <UploadForm /> : <Navigate to="/login" />}
          />
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </Suspense>
    </Router>
  )
}

export default App;
