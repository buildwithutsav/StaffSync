import { useEffect, useMemo, useState } from 'react'
import { CalendarDays, Plus, Clock, CheckCircle2, XCircle, Send } from 'lucide-react'
import API from '../services/api'

const Leaves = () => {
  const [leaves, setLeaves] = useState([])
  const [loading, setLoading] = useState(true)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')
  const [message, setMessage] = useState('')
  const [formData, setFormData] = useState({
    startDate: '',
    endDate: '',
    reason: '',
  })

  const fetchLeaves = async () => {
    try {
      setError('')
      const response = await API.get('/leaves/my-leaves')
      setLeaves(response.data.leaves || [])
    } catch (err) {
      setError(err.response?.data?.message || 'Unable to load leave requests.')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchLeaves()
  }, [])

  const summary = useMemo(() => ({
    total: leaves.length,
    pending: leaves.filter((leave) => leave.status === 'Pending').length,
    approved: leaves.filter((leave) => leave.status === 'Approved').length,
    rejected: leaves.filter((leave) => leave.status === 'Rejected').length,
  }), [leaves])

  const handleSubmit = async (event) => {
    event.preventDefault()
    setError('')
    setMessage('')

    if (formData.endDate < formData.startDate) {
      setError('End date cannot be before the start date.')
      return
    }

    try {
      setSubmitting(true)
      await API.post('/leaves', formData)
      setMessage('Your leave application has been submitted successfully.')
      setFormData({ startDate: '', endDate: '', reason: '' })
      await fetchLeaves()
    } catch (err) {
      setError(err.response?.data?.message || 'Unable to submit leave application.')
    } finally {
      setSubmitting(false)
    }
  }

  const formatDate = (date) =>
    new Date(date).toLocaleDateString('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    })

  return (
    <div className="content-page">
      <header className="page-header">
        <div>
          <span className="section-eyebrow">TIME OFF & REQUESTS</span>
          <h1>Leave Management</h1>
          <p>Apply for time off and keep track of your leave requests.</p>
        </div>
        <div className="leave-header-icon">
          <CalendarDays size={25} />
        </div>
      </header>

      <div className="leave-summary-grid">
        <div className="leave-summary-card">
          <span className="leave-summary-icon"><CalendarDays size={19} /></span>
          <div><small>Total requests</small><strong>{summary.total}</strong></div>
        </div>
        <div className="leave-summary-card">
          <span className="leave-summary-icon pending-icon"><Clock size={19} /></span>
          <div><small>Pending</small><strong>{summary.pending}</strong></div>
        </div>
        <div className="leave-summary-card">
          <span className="leave-summary-icon approved-icon"><CheckCircle2 size={19} /></span>
          <div><small>Approved</small><strong>{summary.approved}</strong></div>
        </div>
        <div className="leave-summary-card">
          <span className="leave-summary-icon rejected-icon"><XCircle size={19} /></span>
          <div><small>Rejected</small><strong>{summary.rejected}</strong></div>
        </div>
      </div>

      <section className="leave-application-card">
        <div className="leave-section-heading">
          <div className="leave-heading-icon"><Plus size={19} /></div>
          <div>
            <h2>New leave application</h2>
            <p>Fill in the details below to submit your request.</p>
          </div>
        </div>

        {message && <p className="leave-feedback success-message">{message}</p>}
        {error && <p className="leave-feedback error-message">{error}</p>}

        <form className="leave-form redesigned-leave-form" onSubmit={handleSubmit}>
          <div className="leave-date-fields">
            <label>
              Start date
              <input
                type="date"
                value={formData.startDate}
                onChange={(event) => setFormData({
                  ...formData,
                  startDate: event.target.value,
                })}
                required
              />
            </label>

            <label>
              End date
              <input
                type="date"
                min={formData.startDate || undefined}
                value={formData.endDate}
                onChange={(event) => setFormData({
                  ...formData,
                  endDate: event.target.value,
                })}
                required
              />
            </label>
          </div>

          <label>
            Reason for leave
            <textarea
              value={formData.reason}
              onChange={(event) => setFormData({
                ...formData,
                reason: event.target.value,
              })}
              placeholder="Briefly explain why you are requesting leave..."
              rows={4}
              required
            />
          </label>

          <div className="leave-form-footer">
            <span>Please review your dates before submitting.</span>
            <button type="submit" disabled={submitting}>
              <Send size={16} />
              {submitting ? 'Submitting...' : 'Submit request'}
            </button>
          </div>
        </form>
      </section>

      <section className="leave-history-card">
        <div className="leave-section-heading history-heading">
          <div>
            <h2>My leave requests</h2>
            <p>Review the status and details of your applications.</p>
          </div>
          <button className="leave-refresh-button" onClick={fetchLeaves} disabled={loading}>
            <Clock size={15} /> Refresh
          </button>
        </div>

        {loading ? (
          <div className="leave-empty">Loading leave requests...</div>
        ) : leaves.length === 0 ? (
          <div className="leave-empty">
            <CalendarDays size={30} />
            <strong>No leave requests yet</strong>
            <span>Your submitted applications will appear here.</span>
          </div>
        ) : (
          <div className="employee-table-wrapper">
            <table className="employee-table leave-table">
              <thead>
                <tr>
                  <th>START DATE</th>
                  <th>END DATE</th>
                  <th>REASON</th>
                  <th>STATUS</th>
                </tr>
              </thead>
              <tbody>
                {[...leaves].sort((a, b) => new Date(b.startDate) - new Date(a.startDate)).map((leave) => (
                  <tr key={leave._id}>
                    <td>{formatDate(leave.startDate)}</td>
                    <td>{formatDate(leave.endDate)}</td>
                    <td className="leave-reason-cell">{leave.reason}</td>
                    <td>
                      <span className={`leave-status status-${leave.status?.toLowerCase()}`}>
                        {leave.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  )
}

export default Leaves
