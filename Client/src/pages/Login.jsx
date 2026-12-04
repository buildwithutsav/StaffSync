import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { loginUser } from '../services/authService'
import {
  Users,
  Eye,
  EyeOff,
  ArrowRight,
  ShieldCheck,
  BarChart3,
  CalendarCheck,
} from 'lucide-react'

const Login = () => {
  const navigate = useNavigate()
  const { login } = useAuth()

  const [formData, setFormData] = useState({
    email: '',
    password: '',
  })

  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const [showPassword, setShowPassword] = useState(false)

  const handleChange = (event) => {
    setFormData({
      ...formData,
      [event.target.name]: event.target.value,
    })
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    setError('')
    setLoading(true)

    try {
      const data = await loginUser(formData)
      login(data.user)
      navigate('/dashboard')
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="auth-page">
      <section className="auth-showcase">
        <div className="auth-showcase-brand">
          <div className="auth-brand-icon"><Users size={23} /></div>
          <span>StaffSync</span>
        </div>

        <div className="auth-showcase-content">
          <span className="auth-showcase-label">PEOPLE FIRST. ALWAYS.</span>
          <h1>Better work<br />starts with<br /><span>better people.</span></h1>
          <p>
            A simpler way to manage your people, support your team,
            and bring everything together in one workspace.
          </p>

          <div className="auth-feature-list">
            <div><Users size={18} /><span>Employee management</span></div>
            <div><CalendarCheck size={18} /><span>Leave and attendance tracking</span></div>
            <div><BarChart3 size={18} /><span>Team insights and development</span></div>
          </div>
        </div>

        <div className="auth-showcase-footer">
          <ShieldCheck size={16} />
          <span>Your workplace, organised.</span>
        </div>
      </section>

      <section className="auth-form-section">
        <div className="auth-form-container">
          <div className="auth-mobile-brand">
            <div className="auth-brand-icon"><Users size={22} /></div>
            <span>StaffSync</span>
          </div>

          <span className="auth-form-eyebrow">YOUR WORKSPACE AWAITS</span>
          <h2>Welcome back</h2>
          <p className="auth-subtitle">
            Sign in to continue to your StaffSync account.
          </p>

          {error && <div className="auth-error">{error}</div>}

          <form onSubmit={handleSubmit} className="auth-form">
            <div className="auth-field">
              <label htmlFor="email">Email address</label>
              <input
                id="email"
                type="email"
                name="email"
                placeholder="you@company.com"
                value={formData.email}
                onChange={handleChange}
                autoComplete="email"
                required
              />
            </div>

            <div className="auth-field">
              <div className="auth-password-label">
                <label htmlFor="password">Password</label>
              </div>
              <div className="auth-password-input">
                <input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  name="password"
                  placeholder="Enter your password"
                  value={formData.password}
                  onChange={handleChange}
                  autoComplete="current-password"
                  required
                />
                <button
                  type="button"
                  className="auth-eye-button"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            <button className="auth-submit-button" type="submit" disabled={loading}>
              {loading ? 'Signing in...' : 'Sign in to StaffSync'}
              {!loading && <ArrowRight size={18} />}
            </button>
          </form>

          <p className="auth-footer">
            Don't have an account? <Link to="/register">Create an account</Link>
          </p>

          <div className="auth-security-note">
            <ShieldCheck size={15} />
            Secure access to your workplace
          </div>
        </div>
      </section>
    </div>
  )
}

export default Login
