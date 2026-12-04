import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  Users,
  CalendarDays,
  ClipboardCheck,
  GraduationCap,
  ArrowUpRight,
  ArrowRight,
  Clock3,
  RefreshCw,
  Building2,
  CalendarCheck,
  UserRound,
  Megaphone,
} from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import API from '../services/api'

const modules = [
  {
    title: 'Employees',
    description: 'View your employee directory',
    path: '/employees',
    icon: Users,
    number: '01',
  },
  {
    title: 'Leave Management',
    description: 'Manage leave applications',
    path: '/leaves',
    icon: CalendarDays,
    number: '02',
  },
  {
    title: 'Attendance',
    description: 'Monitor attendance records',
    path: '/attendance',
    icon: ClipboardCheck,
    number: '03',
  },
  {
    title: 'Training',
    description: 'Explore learning sessions',
    path: '/trainings',
    icon: GraduationCap,
    number: '04',
  },
  {
    title: 'Announcements',
    description: 'Read company updates',
    path: '/announcements',
    icon: Megaphone,
    number: '05',
  },
]

const Dashboard = () => {
  const { user } = useAuth()
  const [stats, setStats] = useState({
    employees: 0,
    pendingLeaves: 0,
    attendance: 0,
    trainings: 0,
  })
  const [activity, setActivity] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const fetchDashboardData = async () => {
    try {
      setLoading(true)
      setError('')

      const [employeeRes, leaveRes, attendanceRes, trainingRes, announcementRes] =
        await Promise.all([
          API.get('/employees'),
          API.get('/leaves'),
          API.get('/attendance'),
          API.get('/trainings'),
          API.get('/announcements'),
        ])

      const employees = employeeRes.data.employees || []
      const leaves = leaveRes.data.leaves || []
      const attendance = attendanceRes.data.attendance || []
      const trainings = trainingRes.data.trainings || []
      const announcements = announcementRes.data.announcements || []

      setStats({
        employees: employees.length,
        pendingLeaves: leaves.filter((leave) => leave.status === 'Pending').length,
        attendance: attendance.length,
        trainings: trainings.length,
      })

      const recentItems = [
        ...leaves.map((item) => ({
          id: item._id,
          title: 'Leave application submitted',
          detail: item.user?.name || user?.name || 'Employee',
          date: item.createdAt || item.startDate,
          type: 'leave',
        })),
        ...announcements.map((item) => ({
          id: item._id,
          title: item.title,
          detail: 'Company announcement',
          date: item.createdAt,
          type: 'announcement',
        })),
        ...attendance.map((item) => ({
          id: item._id,
          title: 'Attendance recorded',
          detail: item.user?.name || user?.name || 'Employee',
          date: item.date,
          type: 'attendance',
        })),
        ...trainings.map((item) => ({
          id: item._id,
          title: item.title,
          detail: 'Training session',
          date: item.date,
          type: 'training',
        })),
      ]

      setActivity(
        recentItems
          .filter((item) => item.date)
          .sort((a, b) => new Date(b.date) - new Date(a.date))
          .slice(0, 5)
      )
    } catch (err) {
      setError(
        err.response?.data?.message ||
          'Unable to load dashboard information. Please try again.'
      )
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchDashboardData()
  }, [])

  const firstName = user?.name?.split(' ')[0] || 'there'

  const formatDate = (date) =>
    new Date(date).toLocaleDateString('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    })

  const statCards = [
    {
      label: 'Total employees',
      value: stats.employees,
      icon: Users,
      note: 'Employee records',
      className: 'stat-blue',
    },
    {
      label: 'Pending leaves',
      value: stats.pendingLeaves,
      icon: CalendarDays,
      note: 'Awaiting a decision',
      className: 'stat-orange',
    },
    {
      label: 'Attendance records',
      value: stats.attendance,
      icon: ClipboardCheck,
      note: 'Recorded entries',
      className: 'stat-purple',
    },
    {
      label: 'Training sessions',
      value: stats.trainings,
      icon: GraduationCap,
      note: 'Available sessions',
      className: 'stat-green',
    },
  ]

  return (
    <div className="dashboard-page">
      <div className="dashboard-page-heading">
        <div>
          <div className="eyebrow">OVERVIEW</div>
          <h1>Dashboard</h1>
          <p>Here is what's happening in your workspace.</p>
        </div>

        <button
          className="dashboard-refresh"
          onClick={fetchDashboardData}
          disabled={loading}
        >
          <RefreshCw size={16} className={loading ? 'spin-icon' : ''} />
          Refresh
        </button>
      </div>

      <section className="dashboard-welcome">
        <div className="welcome-content">
          <span className="welcome-label">YOUR WORKSPACE</span>
          <h2>Good to see you, {firstName}.</h2>
          <p>
            Manage your people, track daily operations and stay updated
            with everything happening at StaffSync.
          </p>
          <Link to="/employees" className="welcome-action">
            Explore employees <ArrowRight size={16} />
          </Link>
        </div>

        <div className="welcome-art" aria-hidden="true">
          <div className="welcome-art-circle">
            <Building2 size={62} strokeWidth={1.1} />
          </div>
          <div className="welcome-art-small">
            <Users size={22} />
          </div>
        </div>
      </section>

      {error && <div className="dashboard-error">{error}</div>}

      <section className="dashboard-stats-section">
        <div className="section-heading">
          <div>
            <h2>Workspace overview</h2>
            <p>A quick look at your HR operations</p>
          </div>
          <span className="live-indicator">
            <span /> LIVE DATA
          </span>
        </div>

        <div className="dashboard-stats-grid">
          {statCards.map((stat) => {
            const Icon = stat.icon

            return (
              <article className="dashboard-stat-card" key={stat.label}>
                <div className={`stat-icon ${stat.className}`}>
                  <Icon size={21} />
                </div>
                <div className="stat-value">
                  {loading ? '—' : stat.value}
                </div>
                <div className="stat-label">{stat.label}</div>
                <div className="stat-note">{stat.note}</div>
              </article>
            )
          })}
        </div>
      </section>

      <section className="dashboard-lower-grid">
        <div className="dashboard-modules-panel">
          <div className="section-heading">
            <div>
              <h2>Workspace modules</h2>
              <p>Everything you need, in one place</p>
            </div>
          </div>

          <div className="dashboard-module-list">
            {modules.map((module) => {
              const Icon = module.icon

              return (
                <Link
                  to={module.path}
                  className="dashboard-module-item"
                  key={module.path}
                >
                  <div className="module-number">{module.number}</div>
                  <div className="module-item-icon">
                    <Icon size={20} />
                  </div>
                  <div className="module-item-text">
                    <strong>{module.title}</strong>
                    <span>{module.description}</span>
                  </div>
                  <ArrowUpRight size={18} className="module-arrow" />
                </Link>
              )
            })}
          </div>
        </div>

        <div className="dashboard-activity-panel">
          <div className="section-heading">
            <div>
              <h2>Recent activity</h2>
              <p>Latest workspace records</p>
            </div>
            <Clock3 size={19} className="activity-heading-icon" />
          </div>

          {loading ? (
            <div className="activity-empty">Loading activity...</div>
          ) : activity.length === 0 ? (
            <div className="activity-empty">
              <CalendarCheck size={28} />
              <strong>No recent activity</strong>
              <span>New records will appear here.</span>
            </div>
          ) : (
            <div className="activity-list">
              {activity.map((item) => (
                <div className="activity-item" key={`${item.type}-${item.id}`}>
                  <div className={`activity-icon activity-${item.type}`}>
                    {item.type === 'leave' && <CalendarDays size={17} />}
                    {item.type === 'announcement' && <Megaphone size={17} />}
                    {item.type === 'attendance' && <UserRound size={17} />}
                    {item.type === 'training' && <GraduationCap size={17} />}
                  </div>
                  <div className="activity-details">
                    <strong>{item.title}</strong>
                    <span>{item.detail}</span>
                    <small>{formatDate(item.date)}</small>
                  </div>
                </div>
              ))}
            </div>
          )}

          <Link to="/announcements" className="activity-footer">
            View announcements <ArrowRight size={15} />
          </Link>
        </div>
      </section>

      <footer className="dashboard-footer">
        <span>StaffSync</span>
        <span>People management, made simpler.</span>
      </footer>
    </div>
  )
}

export default Dashboard
