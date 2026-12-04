import { useEffect, useMemo, useState } from 'react'
import {
  ClipboardCheck, Clock, CheckCircle2, XCircle,
  CalendarDays, RefreshCw, Users
} from 'lucide-react'
import API from '../services/api'
import { useAuth } from '../context/AuthContext'

const Attendance = () => {
  const { user } = useAuth()
  const isHR = user?.role === 'HR'

  const [records, setRecords] = useState([])
  const [loading, setLoading] = useState(true)
  const [marking, setMarking] = useState(false)
  const [error, setError] = useState('')
  const [message, setMessage] = useState('')

  const fetchAttendance = async () => {
    try {
      setLoading(true)
      setError('')

      const response = isHR
        ? await API.get('/attendance')
        : await API.get('/attendance/my-attendance')

      setRecords(response.data.attendance || [])
    } catch (err) {
      setError(err.response?.data?.message || 'Unable to load attendance.')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchAttendance()
  }, [isHR])

  const summary = useMemo(() => ({
    total: records.length,
    present: records.filter((record) => record.status === 'Present').length,
    absent: records.filter((record) => record.status === 'Absent').length,
    halfDay: records.filter((record) => record.status === 'Half Day').length,
  }), [records])

  const today = new Date()
  const todayKey = [
    today.getFullYear(),
    String(today.getMonth() + 1).padStart(2, '0'),
    String(today.getDate()).padStart(2, '0'),
  ].join('-')

  const todayRecord = records.find((record) => {
    const date = new Date(record.date)
    const key = [
      date.getUTCFullYear(),
      String(date.getUTCMonth() + 1).padStart(2, '0'),
      String(date.getUTCDate()).padStart(2, '0'),
    ].join('-')
    return key === todayKey
  })

  const markAttendance = async () => {
    setError('')
    setMessage('')

    try {
      setMarking(true)
      const now = new Date()
      const date = [
        now.getFullYear(),
        String(now.getMonth() + 1).padStart(2, '0'),
        String(now.getDate()).padStart(2, '0'),
      ].join('-')

      await API.post('/attendance', {
        date,
        checkInTime: now.toLocaleTimeString(),
        status: 'Present',
      })

      setMessage('Attendance marked successfully.')
      await fetchAttendance()
    } catch (err) {
      setError(err.response?.data?.message || 'Unable to mark attendance.')
    } finally {
      setMarking(false)
    }
  }

  const formatDate = (value) => {
    const date = new Date(value)
    return date.toLocaleDateString('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      timeZone: 'UTC',
    })
  }

  if (isHR) {
    return (
      <div className="content-page">
        <header className="page-header">
          <div>
            <span className="section-eyebrow">HR MANAGEMENT</span>
            <h1>Attendance Summary</h1>
            <p>Monitor attendance records across your organisation.</p>
          </div>
          <div className="attendance-header-icon">
            <Users size={25} />
          </div>
        </header>

        <div className="attendance-summary-grid">
          <div className="attendance-summary-card">
            <span className="attendance-summary-icon">
              <CalendarDays size={19} />
            </span>
            <div>
              <small>Total records</small>
              <strong>{summary.total}</strong>
            </div>
          </div>

          <div className="attendance-summary-card">
            <span className="attendance-summary-icon present-icon">
              <CheckCircle2 size={19} />
            </span>
            <div>
              <small>Present records</small>
              <strong>{summary.present}</strong>
            </div>
          </div>

          <div className="attendance-summary-card">
            <span className="attendance-summary-icon absent-icon">
              <XCircle size={19} />
            </span>
            <div>
              <small>Absent records</small>
              <strong>{summary.absent}</strong>
            </div>
          </div>

          <div className="attendance-summary-card">
            <span className="attendance-summary-icon halfday-icon">
              <Clock size={19} />
            </span>
            <div>
              <small>Half-day records</small>
              <strong>{summary.halfDay}</strong>
            </div>
          </div>
        </div>

        {error && (
          <p className="attendance-feedback attendance-error">{error}</p>
        )}

        <section className="attendance-history-card">
          <div className="attendance-history-heading">
            <div>
              <h2>All employee attendance</h2>
              <p>Attendance records submitted by employees.</p>
            </div>

            <button
              className="attendance-refresh-button"
              onClick={fetchAttendance}
              disabled={loading}
            >
              <RefreshCw size={15} />
              Refresh
            </button>
          </div>

          {loading ? (
            <div className="attendance-empty">Loading attendance records...</div>
          ) : records.length === 0 ? (
            <div className="attendance-empty">
              <ClipboardCheck size={30} />
              <strong>No attendance records yet</strong>
              <span>Employee attendance records will appear here.</span>
            </div>
          ) : (
            <div className="employee-table-wrapper">
              <table className="employee-table attendance-table">
                <thead>
                  <tr>
                    <th>EMPLOYEE</th>
                    <th>EMAIL</th>
                    <th>DATE</th>
                    <th>CHECK IN</th>
                    <th>CHECK OUT</th>
                    <th>STATUS</th>
                  </tr>
                </thead>

                <tbody>
                  {[...records]
                    .sort((a, b) => new Date(b.date) - new Date(a.date))
                    .map((record) => (
                      <tr key={record._id}>
                        <td>{record.user?.name || 'Unknown employee'}</td>
                        <td>{record.user?.email || '—'}</td>
                        <td>{formatDate(record.date)}</td>
                        <td>{record.checkInTime || '—'}</td>
                        <td>{record.checkOutTime || '—'}</td>
                        <td>
                          <span className={`attendance-status attendance-${record.status?.toLowerCase().replace(' ', '-')}`}>
                            {record.status}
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

  return (
    <div className="content-page">
      <header className="page-header">
        <div>
          <span className="section-eyebrow">TIME & ATTENDANCE</span>
          <h1>Attendance</h1>
          <p>Track your daily attendance and review your work records.</p>
        </div>
        <div className="attendance-header-icon">
          <ClipboardCheck size={25} />
        </div>
      </header>

      <div className="attendance-summary-grid">
        <div className="attendance-summary-card">
          <span className="attendance-summary-icon"><CalendarDays size={19} /></span>
          <div><small>Total records</small><strong>{summary.total}</strong></div>
        </div>
        <div className="attendance-summary-card">
          <span className="attendance-summary-icon present-icon"><CheckCircle2 size={19} /></span>
          <div><small>Present days</small><strong>{summary.present}</strong></div>
        </div>
        <div className="attendance-summary-card">
          <span className="attendance-summary-icon absent-icon"><XCircle size={19} /></span>
          <div><small>Absent days</small><strong>{summary.absent}</strong></div>
        </div>
        <div className="attendance-summary-card">
          <span className="attendance-summary-icon halfday-icon"><Clock size={19} /></span>
          <div><small>Half days</small><strong>{summary.halfDay}</strong></div>
        </div>
      </div>

      <section className="attendance-checkin-card">
        <div className="checkin-main">
          <div className="checkin-icon"><Clock size={24} /></div>
          <div>
            <span className="section-eyebrow">DAILY ATTENDANCE</span>
            <h2>{todayRecord ? 'You are marked present today' : 'Ready to start your day?'}</h2>
            <p>
              {todayRecord
                ? `Check-in recorded at ${todayRecord.checkInTime || 'time unavailable'}.`
                : 'Record your attendance for today using the button.'}
            </p>
          </div>
        </div>
        <button
          className="attendance-mark-button"
          onClick={markAttendance}
          disabled={marking || Boolean(todayRecord)}
        >
          <CheckCircle2 size={17} />
          {todayRecord ? 'Already marked' : marking ? 'Marking...' : 'Mark attendance'}
        </button>
      </section>

      {message && <p className="attendance-feedback attendance-success">{message}</p>}
      {error && <p className="attendance-feedback attendance-error">{error}</p>}

      <section className="attendance-history-card">
        <div className="attendance-history-heading">
          <div>
            <h2>Attendance history</h2>
            <p>Your recorded attendance details.</p>
          </div>
          <button
            className="attendance-refresh-button"
            onClick={fetchAttendance}
            disabled={loading}
          >
            <RefreshCw size={15} />
            Refresh
          </button>
        </div>

        {loading ? (
          <div className="attendance-empty">Loading attendance records...</div>
        ) : records.length === 0 ? (
          <div className="attendance-empty">
            <ClipboardCheck size={30} />
            <strong>No attendance records yet</strong>
            <span>Your attendance history will appear here.</span>
          </div>
        ) : (
          <div className="employee-table-wrapper">
            <table className="employee-table attendance-table">
              <thead>
                <tr>
                  <th>DATE</th>
                  <th>CHECK IN</th>
                  <th>CHECK OUT</th>
                  <th>STATUS</th>
                </tr>
              </thead>
              <tbody>
                {[...records]
                  .sort((a, b) => new Date(b.date) - new Date(a.date))
                  .map((record) => (
                    <tr key={record._id}>
                      <td>{formatDate(record.date)}</td>
                      <td>{record.checkInTime || '—'}</td>
                      <td>{record.checkOutTime || '—'}</td>
                      <td>
                        <span className={`attendance-status attendance-${record.status?.toLowerCase().replace(' ', '-')}`}>
                          {record.status}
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

export default Attendance
