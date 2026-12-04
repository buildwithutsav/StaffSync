import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { registerUser } from '../services/authService'
import {
  Users,
  Eye,
  EyeOff,
  ArrowRight,
  ShieldCheck,
  UserPlus,
  Building2,
} from 'lucide-react'

const Register = () => {
  const navigate = useNavigate()

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    department: '',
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
      await registerUser(formData)
      navigate('/login', {
        state: { message: 'Account created successfully. Please sign in.' },
      })
    } catch (err) {
      setError(
        err.response?.data?.message || 'Registration failed. Please try again.'
      )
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
          <span className="auth-showcase-label">WELCOME TO STAFFSYNC</span>
          <h1>One team.<br />One place.<br /><span>Better together.</span></h1>
          <p>
            Get connected with your workplace. Manage your profile,
            stay updated, and make the most of your employee experience.
          </p>

          <div className="auth-feature-list">
            <div><UserPlus size={18} /><span>Your personal employee workspace</span></div>
            <div><Building2 size={18} /><span>Stay connected with your department</span></div>
            <div><ShieldCheck size={18} /><span>Secure account access</span></div>
          </div>
        </div>

        <div className="auth-showcase-footer">
          <ShieldCheck size={16} />
          <span>Making work simpler, together.</span>
        </div>
      </section>

      <section className="auth-form-section">
        <div className="auth-form-container">
          <div className="auth-mobile-brand">
            <div className="auth-brand-icon"><Users size={22} /></div>
            <span>StaffSync</span>
          </div>

          <span className="auth-form-eyebrow">GET STARTED</span>
          <h2>Create your account</h2>
          <p className="auth-subtitle">
            Enter your details to join your workplace.
          </p>

          {error && <div className="auth-error">{error}</div>}

          <form onSubmit={handleSubmit} className="auth-form">
            <div className="auth-field">
              <label htmlFor="name">Full name</label>
              <input
                id="name"
                name="name"
                placeholder="Enter your full name"
                value={formData.name}
                onChange={handleChange}
                autoComplete="name"
                required
              />
            </div>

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
              <label htmlFor="password">Password</label>
              <div className="auth-password-input">
                <input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  name="password"
                  placeholder="Create a password"
                  value={formData.password}
                  onChange={handleChange}
                  autoComplete="new-password"
                  minLength={6}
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

            <div className="auth-field">
              <label htmlFor="department">Department</label>
              <input
                id="department"
                name="department"
                placeholder="e.g. IT, HR, Finance"
                value={formData.department}
                onChange={handleChange}
              />
            </div>

            <button
              className="auth-submit-button"
              type="submit"
              disabled={loading}
            >
              {loading ? 'Creating account...' : 'Create account'}
              {!loading && <ArrowRight size={18} />}
            </button>
          </form>

          <p className="auth-footer">
            Already have an account? <Link to="/login">Sign in</Link>
          </p>

          <div className="auth-security-note">
            <ShieldCheck size={15} />
            Secure employee account registration
          </div>
        </div>
      </section>
    </div>
  )
}

export default Register
