import { Navigate } from "react-router-dom"

const ProtectedRoute = ({ children , isAuthenticated }) => {
  return (
    <div>
      {isAuthenticated ? children : <Navigate to="/login"  replace/>}
    </div>
  )
}

export default ProtectedRoute