import { useState } from "react"
import { useNavigate } from "react-router-dom"

const Login = () => {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const navigate = useNavigate()

  const handleSubmit = (e) => {
    e.preventDefault()
    
    // STRICT CREDENTIAL CHECK
    if (email === "email" && password === "password") {
      alert("Access Granted!")
      navigate("/") 
    } else {
      alert("Invalid Credentials! Please use 'email' and 'password'.")
    }
  }

  return (
    <div className="login-container">
      <form className="login-card" onSubmit={handleSubmit}>
        <h3>Login</h3>
        
        <label>Email address:</label>
        <input 
          type="text" // Changed to text so you can literally type 'email'
          onChange={(e) => setEmail(e.target.value)} 
          value={email} 
          required
        />

        <label>Password:</label>
        <input 
          type="password" 
          onChange={(e) => setPassword(e.target.value)} 
          value={password} 
          required
        />

        <button className="login-submit-btn">Log in</button>
      </form>
    </div>
  )
}

export default Login